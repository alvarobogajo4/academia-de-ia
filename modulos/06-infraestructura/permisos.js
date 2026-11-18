// Pilar 06, lección "Permisos en proyectos complejos" (Decisión de arquitecto)
// Fuente: code.claude.com/docs/en/permissions (ver docs/fuentes.md)
// Caso real: el modo de trabajo de esta academia y la raíz del repositorio git del alumno.

(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  // ---------- Evaluador de reglas (versión simplificada para aprender) ----------
  const escapar = (s) => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&');

  function parsearRegla(txt) {
    const m = txt.trim().match(/^([A-Za-z_]+)(?:\((.*)\))?$/);
    return m ? { tool: m[1], spec: m[2] === undefined ? null : m[2].trim(), texto: txt.trim() } : null;
  }

  // Bash: * = cualquier texto; un " *" final (único comodín) también acepta el comando sin nada detrás
  function casaBash(spec, cmd) {
    if (spec === null || spec === '*') return true;
    const re = new RegExp('^' + spec.split('*').map(escapar).join('.*') + '$');
    if (re.test(cmd)) return true;
    const comodines = (spec.match(/\*/g) || []).length;
    return comodines === 1 && spec.endsWith(' *') && cmd === spec.slice(0, -2);
  }

  // Rutas: ** = cualquier nivel, * = dentro de una carpeta. En deny/ask, también a cualquier profundidad.
  function casaRuta(spec, ruta, profundo) {
    if (spec === null) return true;
    const limpia = (p) => p.replace(/^\.\//, '').replace(/^\//, '');
    const patron = limpia(spec), r = limpia(ruta);
    const re = new RegExp('^' + patron.split('**').map(t => t.split('*').map(escapar).join('[^/]*')).join('.*') + '$');
    if (re.test(r)) return true;
    return profundo && r.split('/').some((_, i, a) => re.test(a.slice(i).join('/')));
  }

  function casa(regla, accion, tipo) {
    const profundo = tipo !== 'allow';
    if (accion.tool === 'Bash') return regla.tool === 'Bash' && casaBash(regla.spec, accion.arg);
    if (accion.tool === 'WebFetch') {
      if (regla.tool !== 'WebFetch') return false;
      if (regla.spec === null) return true;
      const dom = (regla.spec.match(/^domain:(.+)$/) || [])[1];
      return !!dom && (accion.arg === dom || accion.arg.endsWith('.' + dom));
    }
    // Archivos: un Read en deny también bloquea Edit y Write sobre esa ruta
    const herramientas = regla.tool === 'Read' && tipo === 'deny' ? ['Read', 'Edit', 'Write'] : [regla.tool];
    return herramientas.includes(accion.tool) && casaRuta(regla.spec, accion.arg, profundo);
  }

  const partes = (cmd) => cmd.split(/\s*(?:&&|\|\||;|\|)\s*/).map(s => s.trim()).filter(Boolean);

  function evaluar(reglas, accion) {
    const buscar = (tipo, sub) => reglas[tipo].find(r => casa(r, sub, tipo));
    const subs = accion.tool === 'Bash' ? partes(accion.arg).map(arg => ({ tool: 'Bash', arg })) : [accion];
    for (const tipo of ['deny', 'ask']) {
      for (const s of subs) { const r = buscar(tipo, s); if (r) return { res: tipo, regla: r.texto, sub: subs.length > 1 ? s.arg : null }; }
    }
    const permitidas = subs.map(s => buscar('allow', s));
    if (permitidas.every(Boolean)) return { res: 'allow', regla: permitidas.map(r => r.texto).join(' + ') };
    const falta = subs[permitidas.findIndex(r => !r)];
    return { res: 'modo', regla: null, sub: subs.length > 1 ? falta.arg : null };
  }

  const ACCIONES = [
    { tool: 'Bash', arg: 'npm run test' },
    { tool: 'Bash', arg: 'git commit -m "cierre de octubre"' },
    { tool: 'Bash', arg: 'git push origin main' },
    { tool: 'Bash', arg: 'npm run build && git push origin main' },
    { tool: 'Bash', arg: 'rm -rf informes/antiguos' },
    { tool: 'Edit', arg: 'src/calculos.js' },
    { tool: 'Read', arg: '.env' },
    { tool: 'Edit', arg: 'datos/crudos/nominas_2025.xlsx' },
    { tool: 'Read', arg: 'docs/manual.md' },
    { tool: 'WebFetch', arg: 'api.bolsa.com' },
  ];

  const INICIAL = {
    allow: 'Bash(npm run *)\nBash(git commit *)\nEdit(src/**)\nWebFetch(domain:api.bolsa.com)',
    ask: 'Bash(git push *)',
    deny: 'Read(./.env)\nRead(datos/crudos/**)\nBash(rm *)',
  };

  const RES = {
    allow: ['Se ejecuta sin preguntar', 'text-ok', 'border-ok/40'],
    ask: ['Te pregunta', 'text-piloto', 'border-piloto/40'],
    deny: ['Bloqueado', 'text-[#F08A8A]', 'border-[#F08A8A]/40'],
    modo: ['Sin regla: decide el modo', 'text-tenue', 'border-borde'],
  };

  // ---------- Trampas del comodín (de la documentación oficial) ----------
  const TRAMPAS = [
    { p: '¿La regla allow Bash(ls*) permite ejecutar lsof?', ok: 0, o: ['Sí', 'No'],
      por: 'Sin espacio antes del *, “ls*” casa con todo lo que empiece por ls, incluido lsof. Con Bash(ls *) no pasaría.' },
    { p: 'Quieres permitir solo “git log” y escribes allow Bash(git *). ¿Permite git push origin main?', ok: 0, o: ['Sí', 'No'],
      por: 'El * va detrás del subcomando: Bash(git log *). Con Bash(git *) permites cualquier orden de git, push incluido.' },
    { p: 'Tienes deny Bash(git push *). ¿Bloquea “git -C . push origin main”?', ok: 1, o: ['Sí', 'No'],
      por: 'No. Las reglas comparan el texto del comando, y esa forma alternativa no coincide. Una regla de Bash no es una frontera de seguridad: para eso están el sandbox y los hooks.' },
    { p: 'Tienes allow Bash(npm run *). ¿Se ejecuta sin preguntar “npm run build && rm -rf dist”?', ok: 1, o: ['Sí', 'No'],
      por: 'En un comando compuesto, cada parte debe estar permitida. “rm -rf dist” no lo está, así que Claude Code pregunta (o bloquea, si hay un deny).' },
  ];

  // ---------- Modos ----------
  const MODOS = [
    ['default (Manual)', 'Pregunta la primera vez que usa cada herramienta.', 'Proyectos nuevos o delicados.'],
    ['acceptEdits', 'Acepta solo las ediciones de archivos y comandos básicos de carpetas.', 'Sesiones largas de edición en un proyecto que conoces.'],
    ['plan', 'Lee y explora, pero no modifica tus archivos.', 'Entender un proyecto ajeno antes de tocar nada.'],
    ['auto', 'No interrumpe: un clasificador revisa cada acción antes de ejecutarla.', 'Trabajo diario fluido con un vigilante.'],
    ['dontAsk', 'Nunca pregunta: deniega todo lo que no esté preaprobado.', 'Agentes desatendidos (de noche, en servidores).'],
    ['bypassPermissions', 'Se salta las preguntas (salvo excepciones).', 'Solo en entornos aislados y desechables, sin datos reales.'],
  ];
  const ESCENARIOS_MODO = [
    { s: 'Te pasan el repositorio de un cliente y primero quieres entenderlo sin tocar nada.', ok: 'plan' },
    { s: 'Un agente revisará informes cada noche en un servidor, sin nadie delante, y solo puede hacer lo preaprobado.', ok: 'dontAsk' },
    { s: 'Llevas horas editando tu propio proyecto y aprobar cada edición te frena.', ok: 'acceptEdits' },
    { s: 'Un contenedor de pruebas desechable, aislado y sin datos reales.', ok: 'bypassPermissions' },
  ];

  const CAPAS = [
    ['CLAUDE.md', 'Una petición. Da forma a lo que Claude intenta.', 'Puede no cumplirse.', 'border-tenue/40'],
    ['Reglas de permisos', 'Claude Code decide qué herramientas y comandos se permiten.', 'Se comparan con el texto: hay formas alternativas que no casan.', 'border-senal/40'],
    ['Hook PreToolUse', 'Tu propia lógica revisa cada acción. Su “no” vale en cualquier modo.', 'Solo ve lo que pasa por las herramientas de Claude.', 'border-piloto/40'],
    ['Sandbox', 'El sistema operativo bloquea archivos y red a todos los procesos.', 'La capa más dura: no depende del texto del comando.', 'border-ok/40'],
  ];

  const btn = 'rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-tenue/60';
  const campo = 'mt-1 w-full rounded-md border border-borde bg-black/30 px-3 py-2 font-mono text-[12px] text-white outline-none focus:border-senal';

  window.LECCIONES['infraestructura/permisos'] = {
    html: () => `
      ${encargo({
        cita: 'O Claude nos pregunta cada dos minutos y acabamos aprobando sin leer, o le damos vía libre y rezamos. ¿No hay término medio?',
        quien: 'El responsable técnico de un equipo de nóminas con tres personas y un agente que trabaja de noche.',
        texto: 'Es el dilema de todos los proyectos serios. Demasiadas preguntas cansan, y el equipo termina pulsando “sí” por inercia: los avisos dejan de proteger. Demasiada libertad y un comando borra lo que no debía. La respuesta de arquitecto es una política: lo rutinario, libre; lo arriesgado, con pregunta; lo prohibido, imposible.',
      })}

      <section class="space-y-5">
        ${apartado('Allow, ask y deny')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">La frase clave de la documentación: <span class="text-white">las reglas de permisos las aplica Claude Code, no el modelo</span>. Lo que escribes en CLAUDE.md da forma a lo que Claude <em>intenta</em>; los permisos deciden lo que se le <em>permite</em>.</p>
        <div class="grid gap-3 sm:grid-cols-3">
          ${[
            ['allow', 'Sin preguntar', 'Lo rutinario: pruebas, compilar, editar el código.', 'text-ok'],
            ['ask', 'Pregunta antes', 'Lo arriesgado pero necesario: publicar, subir a git.', 'text-piloto'],
            ['deny', 'Nunca', 'Lo prohibido: secretos, datos originales, borrados.', 'text-[#F08A8A]'],
          ].map(([k, t, d, c]) => `<div class="rounded-lg border border-borde bg-panel p-4"><p class="font-mono text-[13px] ${c}">${k}</p><p class="mt-1 font-display text-lg font-semibold text-white">${t}</p><p class="mt-1 text-sm leading-relaxed text-tenue">${d}</p></div>`).join('')}
        </div>
        ${caja('El orden que lo decide todo', `
          <p>Claude Code mira primero <span class="text-[#F08A8A]">deny</span>, después <span class="text-piloto">ask</span> y por último <span class="text-ok">allow</span>. Gana la primera coincidencia, y lo específico de una regla no cambia el orden. Por eso <span class="text-white">un allow nunca abre una excepción en un deny</span>: si prohíbes ${codigo('Bash(aws *)')}, permitir ${codigo('Bash(aws s3 ls)')} no sirve de nada.</p>
        `)}
        ${porQueCuando(
          'Una política bien hecha reduce las preguntas a las que importan. Así cada aviso se lee, y lo que nunca debe ocurrir no depende de que alguien esté atento.',
          'Al empezar cualquier proyecto con datos reales, al meter a un agente que trabaja sin supervisión y cada vez que el equipo empieza a aprobar sin leer.'
        )}
      </section>

      <section class="space-y-4">
        ${apartado('El evaluador en vivo')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Esta es la política del equipo de nóminas. Mira cómo decide Claude Code cada acción y qué regla gana. Después cambia las reglas y observa qué pasa.</p>
        <div class="rounded-lg border border-piloto/40 bg-panel">
          <div class="flex flex-wrap items-baseline justify-between gap-2 border-b border-borde px-5 py-3">
            <p class="inline-flex items-center gap-2 text-sm font-medium text-piloto"><span class="h-1.5 w-1.5 rounded-full bg-piloto shadow-[0_0_6px_#F2B84B]"></span>Política de permisos</p>
            <button id="pol-reset" class="text-sm text-tenue underline underline-offset-4 hover:text-white">Volver a la política inicial</button>
          </div>
          <div class="grid lg:grid-cols-[19rem_minmax(0,1fr)]">
            <div class="min-w-0 space-y-3 p-5 text-sm">
              ${[['deny', 'text-[#F08A8A]'], ['ask', 'text-piloto'], ['allow', 'text-ok']].map(([k, c]) => `
                <label class="block"><span class="font-mono ${c}">${k}</span> <span class="text-tenue">(una regla por línea)</span>
                  <textarea id="r-${k}" rows="${k === 'ask' ? 2 : 4}" class="${campo}" spellcheck="false"></textarea></label>`).join('')}
              <details class="text-tenue"><summary class="cursor-pointer hover:text-white">Ver como settings.json</summary>
                <pre id="pol-json" class="mt-2 overflow-x-auto rounded-lg bg-black/40 p-3 font-mono text-[11px] leading-5 text-tinta/90"></pre></details>
            </div>
            <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
              <ul id="acciones" class="space-y-2" aria-live="polite"></ul>
              <p class="mt-3 text-xs text-tenue/70">Evaluador simplificado para aprender, fiel al orden y a los ejemplos de la documentación. Claude Code tiene más matices (comandos de solo lectura que no preguntan nunca, envoltorios como timeout, enlaces simbólicos…).</p>
            </div>
          </div>
        </div>
        <ul class="grid gap-2 text-sm sm:grid-cols-3">
          <li class="rounded-lg border border-borde bg-panel p-3 text-tenue"><span class="text-white">Fíjate en la acción 4:</span> “npm run build” está permitido, pero el comando compuesto entero pregunta por culpa de su segunda parte.</li>
          <li class="rounded-lg border border-borde bg-panel p-3 text-tenue"><span class="text-white">Y en la 8:</span> no hay ninguna regla Edit para datos/crudos, pero el Read en deny también bloquea las ediciones.</li>
          <li class="rounded-lg border border-borde bg-panel p-3 text-tenue"><span class="text-white">Prueba:</span> añade ${codigo('Bash(rm *)')} a allow. Sigue bloqueado: deny va primero.</li>
        </ul>
      </section>

      <section class="space-y-4">
        ${apartado('Las trampas del comodín')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Ejemplos sacados de la documentación oficial. Una regla mal escrita da una falsa sensación de seguridad.</p>
        <ol id="trampas" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      <section class="space-y-4">
        ${apartado('Defensa en capas')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">La documentación es honesta: una regla de Bash compara el texto del comando, así que ${codigo('Bash(rm *)')} no para ${codigo('/bin/rm')} ni ${codigo("bash -c 'rm …'")}. Por eso un arquitecto no confía en una sola barrera, sino en varias, de la más blanda a la más dura:</p>
        <ol class="space-y-2">
          ${CAPAS.map(([t, d, l, c], i) => `
            <li class="rounded-lg border ${c} bg-panel p-4" style="margin-left:${i * 1.25}rem">
              <p class="font-display text-lg font-semibold text-white"><span class="mr-2 text-sm tabular-nums text-tenue">${i + 1}</span>${t}</p>
              <p class="text-sm leading-relaxed text-tinta/90">${d} <span class="text-tenue">${l}</span></p>
            </li>`).join('')}
        </ol>
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Para datos de nóminas: deny en los permisos <em>y</em> un hook que proteja la carpeta (lección anterior) <em>y</em>, si el agente trabaja solo, el sandbox (próxima lección).</p>
      </section>

      <section class="space-y-4">
        ${apartado('Dónde viven las reglas y quién gana')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[34rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Archivo</th><th class="p-3 font-medium">Para</th><th class="p-3 font-medium">Peso</th></tr></thead>
            <tbody class="text-tinta/90">
              ${[
                ['Políticas de la organización', 'Normas de empresa que nadie puede saltarse', 'Máximo'],
                ['Opciones al arrancar Claude Code', 'Una sesión concreta', 'Alto'],
                ['.claude/settings.local.json', 'Tus ajustes en este proyecto, fuera de git', 'Medio'],
                ['.claude/settings.json', 'La política del equipo, compartida por git', 'Medio'],
                ['~/.claude/settings.json', 'Tus preferencias en todos los proyectos', 'Base'],
              ].map(([a, b, c]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-mono text-[12px] text-white">${a}</td><td class="p-3">${b}</td><td class="p-3">${c}</td></tr>`).join('')}
            </tbody>
          </table>
        </div>
        ${caja('Dos reglas de oro', `
          <p><span class="text-white">Un deny en cualquier nivel no se puede deshacer desde otro.</span> Si tu proyecto prohíbe algo, tu configuración personal no puede permitirlo, y viceversa.</p>
          <p><span class="text-white">Las reglas allow de un proyecto necesitan tu confianza.</span> Las de ${codigo('.claude/settings.json')} solo se aplican cuando aceptas el aviso de confianza de esa carpeta. Las de deny y ask, no: solo restringen. Así, un repositorio ajeno no puede darse permisos a sí mismo sin que lo veas.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Los modos de permisos')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Las reglas son la política y el modo es el “ambiente” de la sesión. Se alternan con ${codigo('Shift + Tab')}.</p>
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[36rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Modo</th><th class="p-3 font-medium">Qué hace</th><th class="p-3 font-medium">Para</th></tr></thead>
            <tbody class="text-tinta/90">${MODOS.map(([m, q, p]) => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-mono text-[12px] text-white">${m}</td><td class="p-3">${q}</td><td class="p-3">${p}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <ol id="modos" class="divide-y divide-borde rounded-lg border border-borde bg-panel"></ol>
      </section>

      ${caja('Caso real: dos hallazgos en tu propio equipo', `
        <p><span class="text-white">Esta academia se construye en modo auto.</span> Un clasificador revisa cada acción antes de ejecutarla, y por eso has visto pocas preguntas. Cuando rechazaste una acción, el trabajo se detuvo hasta que diste la siguiente instrucción: tú también eres parte de la política.</p>
        <p><span class="text-piloto">Hallazgo importante:</span> el repositorio git de tu ordenador empieza en tu carpeta de usuario completa (${codigo('C:\\Users\\Usuario')}), no en este proyecto. La documentación indica que la confianza de un espacio de trabajo se guarda por la raíz del repositorio. En la práctica, la confianza que das podría abarcar todo tu usuario, y las reglas allow de cualquier carpeta de dentro se aplicarían bajo esa misma confianza.</p>
        <p><span class="text-white">Recomendación de arquitecto:</span> que cada proyecto sea su propio repositorio (${codigo('git init')} dentro de APP_IA, como enseña el <a href="#dia-cero/scaffolding" class="text-senal underline underline-offset-4">pilar 01</a>). Así la confianza, las reglas y el historial quedan acotados al proyecto.</p>
      `)}

      ${caja('Pensar a escala', `
        <p><span class="text-white">Contra la fatiga de permisos:</span> cada pregunta innecesaria resta atención a las importantes. Pon en allow lo rutinario y deja ask solo para lo que de verdad merece una pausa.</p>
        <p><span class="text-white">En un equipo:</span> la política vive en ${codigo('.claude/settings.json')}, se revisa como el código y se sube a git. Las excepciones personales, en settings.local.json.</p>
        <p><span class="text-white">Para un cliente:</span> “el agente no puede leer el archivo de secretos ni tocar los datos originales, y está configurado así” es una frase que cierra contratos. Enséñale la política.</p>
      `)}

      ${reto('Escribe la política de permisos de tu proyecto de análisis de empresas: qué va en allow (lo rutinario), qué en ask (lo arriesgado) y qué en deny (claves de API, datos originales, borrados). Pégala en el evaluador, comprueba cada acción y, cuando te convenza, guárdala en .claude/settings.json de ese proyecto.')}

      ${fuente('documentación oficial de Claude Code, “Configure permissions” (code.claude.com/docs/en/permissions), consultada en noviembre de 2026; hallazgos reales en la configuración del alumno.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const tas = { allow: $('#r-allow'), ask: $('#r-ask'), deny: $('#r-deny') };

      const leer = () => Object.fromEntries(Object.entries(tas).map(([k, t]) => [k, t.value.split('\n').map(parsearRegla).filter(Boolean)]));

      const pintar = () => {
        const reglas = leer();
        $('#pol-json').textContent = JSON.stringify({ permissions: Object.fromEntries(Object.entries(reglas).reverse().map(([k, v]) => [k, v.map(r => r.texto)])) }, null, 2);
        $('#acciones').innerHTML = ACCIONES.map((a, i) => {
          const r = evaluar(reglas, a);
          const [txt, c, b] = RES[r.res];
          return `
            <li class="rounded-lg border ${b} bg-fondo p-3" data-a="${i}">
              <div class="flex flex-wrap items-baseline justify-between gap-2">
                <span class="min-w-0 font-mono text-[12px] text-white"><span class="mr-2 text-tenue">${i + 1}</span>${a.tool}: ${a.arg.replace(/</g, '&lt;')}</span>
                <span class="text-sm font-medium ${c}">${txt}</span>
              </div>
              <p class="mt-1 text-xs text-tenue">${r.regla ? `Regla: <span class="font-mono text-tinta/90">${r.regla}</span>` : 'Ninguna regla coincide.'}${r.sub ? ` · Por la parte “<span class="font-mono">${r.sub}</span>”` : ''}</p>
            </li>`;
        }).join('');
      };
      const cargar = () => { Object.entries(INICIAL).forEach(([k, v]) => (tas[k].value = v)); pintar(); };
      Object.values(tas).forEach(t => (t.oninput = pintar));
      $('#pol-reset').onclick = cargar;
      cargar();

      // Trampas
      $('#trampas').innerHTML = TRAMPAS.map((t, i) => `
        <li class="p-5" data-t="${i}">
          <p class="text-white">${t.p}</p>
          <div class="mt-3 flex gap-2">${t.o.map((o, j) => `<button data-j="${j}" class="tr-op ${btn}">${o}</button>`).join('')}</div>
          <p class="tr-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('#trampas [data-t]').forEach(li => {
        const t = TRAMPAS[+li.dataset.t];
        li.querySelectorAll('.tr-op').forEach(b => (b.onclick = () => {
          const bien = +b.dataset.j === t.ok;
          li.querySelectorAll('.tr-op').forEach(x => x.classList.remove('border-ok', 'border-[#F08A8A]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#F08A8A]');
          const e = li.querySelector('.tr-exp');
          e.className = `tr-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#F08A8A]'}`;
          e.textContent = (bien ? 'Correcto. ' : 'No. ') + t.por;
        }));
      });

      // Modos
      const OPC = ['plan', 'acceptEdits', 'auto', 'dontAsk', 'bypassPermissions'];
      $('#modos').innerHTML = ESCENARIOS_MODO.map((m, i) => `
        <li class="p-5" data-m="${i}">
          <p class="text-white">${m.s}</p>
          <div class="mt-3 flex flex-wrap gap-2">${OPC.map(o => `<button data-o="${o}" class="mo-op ${btn} font-mono text-[12px]">${o}</button>`).join('')}</div>
          <p class="mo-exp mt-2 hidden text-sm leading-relaxed"></p>
        </li>`).join('');
      raiz.querySelectorAll('#modos [data-m]').forEach(li => {
        const m = ESCENARIOS_MODO[+li.dataset.m];
        li.querySelectorAll('.mo-op').forEach(b => (b.onclick = () => {
          const bien = b.dataset.o === m.ok;
          li.querySelectorAll('.mo-op').forEach(x => x.classList.remove('border-ok', 'border-[#F08A8A]'));
          b.classList.add(bien ? 'border-ok' : 'border-[#F08A8A]');
          const e = li.querySelector('.mo-exp');
          const fila = MODOS.find(x => x[0].startsWith(m.ok));
          e.className = `mo-exp mt-2 text-sm leading-relaxed ${bien ? 'text-ok' : 'text-[#F08A8A]'}`;
          e.textContent = bien ? `Correcto. ${fila[1]}` : `Mejor: ${m.ok}. ${fila[1]} Ideal para: ${fila[2].toLowerCase()}`;
        }));
      });
    },
  };
})();
