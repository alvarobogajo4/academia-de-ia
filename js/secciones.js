// Secciones de apoyo: Mi progreso, Tecnologías, Mis proyectos, Laboratorio, Chuleta y Bitácora.
// Cada sección: { titulo, html(sub), init(raiz, sub) }. `sub` es lo que va tras la barra en la URL (#tecnologias/html).
// Usa funciones de js/app.js (estado, piloto, completada…) que ya existen cuando se pinta la página.

window.SECCIONES = (function () {
  const { codigo } = window.Piezas;
  const cabecera = (titulo, intro) => `
    <header>
      <h1 class="font-display text-4xl font-bold text-white sm:text-5xl">${titulo}</h1>
      <p class="mt-3 max-w-[62ch] text-[17px] leading-relaxed text-tenue">${intro}</p>
    </header>`;

  const buscador = (id, texto) => `
    <label class="block max-w-md">
      <span class="sr-only">${texto}</span>
      <input id="${id}" type="search" placeholder="${texto}" autocomplete="off"
        class="w-full rounded-md border border-borde bg-panel px-3 py-2 text-tinta placeholder:text-tenue/70 outline-none focus:border-senal">
    </label>`;

  const normalizar = (t) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

  // ---------- Sincronización entre ordenadores (lógica en js/sincronizar.js) ----------
  const btnSync = 'rounded-md border border-borde px-3 py-1.5 text-sm text-tinta hover:border-senal hover:text-senal';
  function panelSync() {
    const S = window.Sync;
    const rutina = `<p class="text-sm leading-relaxed text-tenue"><span class="text-white">Tu rutina:</span> al empezar, ${codigo('git pull')} y abre la web; al terminar, ${codigo('git add -A')}, ${codigo('git commit -m "Progreso"')} y ${codigo('git push')}. El archivo viaja con el resto del proyecto.</p>`;
    const cuerpo = {
      'conectado': `<p class="text-ok">Sincronizado. Cada lección y cada paso que marcas se guardan en progreso.json.</p>${rutina}`,
      'reconectar': `<p class="text-tinta">El navegador pide confirmar el permiso en esta sesión.</p><button id="sync-reconectar" class="${btnSync}">Reconectar con progreso.json</button>`,
      'sin-conectar': `<p class="text-tinta">Ahora tu progreso solo vive en este navegador. Conéctalo a un archivo del proyecto para que viaje entre tus ordenadores con git.</p>
        <div class="flex flex-wrap gap-2"><button id="sync-crear" class="${btnSync}">Crear progreso.json (primer ordenador)</button><button id="sync-abrir" class="${btnSync}">Abrir progreso.json (ya existe)</button></div>
        <p class="text-sm text-tenue">Guárdalo en la carpeta raíz del proyecto, junto a index.html. En el otro ordenador, tras el ${codigo('git pull')}, usa “Abrir”.</p>`,
      'error': `<p class="text-[#B91C1C]">No se pudo leer o escribir el archivo. Vuelve a elegirlo.</p><div class="flex flex-wrap gap-2"><button id="sync-crear" class="${btnSync}">Crear progreso.json</button><button id="sync-abrir" class="${btnSync}">Abrir progreso.json</button></div>`,
      'no-disponible': `<p class="text-tinta">Este navegador no permite guardar en archivos. Usa Chrome o Edge, o la opción manual de abajo.</p>`,
      'nube': `<p class="text-ok">Tu progreso se guarda en tu cuenta de Claude: lo verás igual en el ordenador del trabajo, en el personal, en la tablet y en el móvil.</p>
        <p class="text-sm text-tenue">Si tienes progreso en progreso.json (la versión local), impórtalo una vez con la opción de abajo: se une con el que ya hay, sin borrar nada.</p>`,
      'nube-conectando': `<p class="text-tenue">Conectando con tu cuenta de Claude…</p>`,
      'nube-sin-sesion': `<p class="text-tinta">No hay una sesión de Claude activa en esta vista, así que el progreso solo se guarda en este dispositivo. Abre la academia desde claude.ai con tu cuenta.</p>`,
      'nube-error': `<p class="text-[#B91C1C]">No se pudo guardar en tu cuenta. El progreso sigue en este dispositivo y se subirá en cuanto vuelva la conexión (al recargar).</p>`,
      'cuenta': `<p class="text-ok">Tu progreso se guarda en tu cuenta de la academia: entra con el mismo correo en el móvil, la tablet o cualquier ordenador y lo verás igual.</p>`,
      'cuenta-conectando': `<p class="text-tenue">Trayendo tu progreso de tu cuenta…</p>`,
      'cuenta-error': `<p class="text-[#B91C1C]">No se pudo guardar en tu cuenta. El progreso sigue en este dispositivo y se subirá al recargar con conexión.</p>`,
    }[S.estado] || '';
    // Cuenta propia: entrar con un código por correo, o ver con qué cuenta has entrado
    let cuenta = '';
    if (S.usuario) {
      cuenta = `<p class="text-sm text-tenue">Has entrado como <span class="text-white">${S.usuario.correo}</span>. <button id="cuenta-salir" class="text-senal hover:underline">Salir</button> <span class="text-tenue">(tu progreso sigue en la cuenta; este dispositivo lo olvida)</span></p>`;
    } else if (S.cuentaDisponible && !S.correoPendiente) {
      cuenta = `<form id="cuenta-correo" class="space-y-2 rounded-md border border-senal/40 bg-senal/[.04] p-4">
          <p class="font-medium text-white">Entra con tu correo y ten tu progreso en todos tus dispositivos</p>
          <p class="text-sm text-tenue">Te enviamos un enlace de acceso; sin contraseñas. Si es la primera vez, se crea tu cuenta.</p>
          <div class="flex flex-wrap gap-2"><input id="cuenta-email" type="email" autocomplete="email" required placeholder="tu@correo.com" class="min-w-[14rem] flex-1 rounded-md border border-borde bg-fondo px-3 py-1.5 text-sm text-white">
          <button class="rounded-md bg-senal px-3 py-1.5 text-sm font-medium text-fondo hover:bg-white">Enviarme el acceso</button></div>
          <p id="cuenta-msg" class="text-sm"></p></form>`;
    } else if (S.cuentaDisponible) {
      cuenta = `<form id="cuenta-codigo" class="space-y-2 rounded-md border border-senal/40 bg-senal/[.04] p-4">
          <p class="font-medium text-white">Revisa tu correo</p>
          <p class="text-sm text-tenue">Te hemos escrito a <span class="text-white">${S.correoPendiente}</span>. Abre el enlace del correo <span class="text-white">en este mismo navegador</span> (si lo abres en otro, no entrará). Si el correo trae un código, puedes escribirlo aquí. Si no llega, mira en correo no deseado.</p>
          <div class="flex flex-wrap gap-2"><input id="cuenta-token" inputmode="numeric" autocomplete="one-time-code" required placeholder="Código" class="w-40 rounded-md border border-borde bg-fondo px-3 py-1.5 font-mono text-sm text-white">
          <button class="rounded-md bg-senal px-3 py-1.5 text-sm font-medium text-fondo hover:bg-white">Entrar</button>
          <button type="button" id="cuenta-otro" class="text-sm text-tenue hover:text-senal">Usar otro correo</button></div>
          <p id="cuenta-msg" class="text-sm"></p></form>`;
    }
    return `
      <section class="space-y-3 rounded-lg border border-borde bg-panel p-5">
        <h2 class="font-display text-xl font-semibold text-white">Tu progreso en todos tus dispositivos</h2>
        ${cuenta}
        ${cuerpo}
        <details class="text-sm text-tenue"${S.enNube ? ' open' : ''}><summary class="cursor-pointer hover:text-white">${S.enNube ? 'Traer el progreso de progreso.json' : 'Alternativa manual: exportar e importar'}</summary>
          <div class="mt-3 flex flex-wrap items-center gap-2">
            ${S.enNube ? '' : `<button id="sync-exportar" class="${btnSync}">Exportar progreso</button>`}
            <label class="${btnSync} cursor-pointer">Importar progreso<input id="sync-importar" type="file" accept=".json,application/json" class="sr-only"></label>
            <span id="sync-msg" class="text-sm"></span>
          </div></details>
      </section>`;
  }
  function activarSync(raiz) {
    const S = window.Sync, $ = (s) => raiz.querySelector(s);
    if ($('#sync-crear')) $('#sync-crear').onclick = () => S.conectar(true);
    if ($('#sync-abrir')) $('#sync-abrir').onclick = () => S.conectar(false);
    if ($('#sync-reconectar')) $('#sync-reconectar').onclick = () => S.reconectar();
    if ($('#sync-exportar')) $('#sync-exportar').onclick = () => S.exportar();
    // Cuenta propia
    const enviar = async (form, accion) => {
      const msg = $('#cuenta-msg'), boton = form.querySelector('button:not([type=button])');
      boton.disabled = true; msg.className = 'text-sm text-tenue'; msg.textContent = 'Un momento…';
      try { await accion(); } catch (err) { msg.className = 'text-sm text-[#B91C1C]'; msg.textContent = err.message; boton.disabled = false; }
    };
    if ($('#cuenta-correo')) $('#cuenta-correo').onsubmit = (e) => { e.preventDefault(); enviar(e.target, () => S.enviarCodigo($('#cuenta-email').value)); };
    if ($('#cuenta-codigo')) $('#cuenta-codigo').onsubmit = (e) => { e.preventDefault(); enviar(e.target, () => S.verificarCodigo($('#cuenta-token').value)); };
    if ($('#cuenta-otro')) $('#cuenta-otro').onclick = () => S.cambiarCorreo();
    if ($('#cuenta-salir')) $('#cuenta-salir').onclick = () => S.salir();
    $('#sync-importar').onchange = async (e) => {
      const f = e.target.files[0]; if (!f) return;
      try { await S.importar(f); } catch (err) { $('#sync-msg').textContent = err.message; $('#sync-msg').className = 'text-sm text-[#B91C1C]'; }
    };
  }

  // ---------- Mi progreso ----------
  const progreso = {
    titulo: 'Mi progreso',
    html() {
      const todas = todasLasLecciones();
      const hechas = todas.filter(l => completada(l.clave)).length;
      const siguiente = todas.find(l => !completada(l.clave) && window.LECCIONES[l.clave]) || todas.find(l => !completada(l.clave));
      const pilaresHechos = PILARES.filter(p => estado(p) === 'hecho').length;

      const filas = PILARES.map(p => {
        const n = p.lecciones.filter(l => completada(`${p.id}/${l.id}`)).length;
        const pct = Math.round((n / p.lecciones.length) * 100);
        return `
          <a href="#${p.id}" class="group grid items-center gap-x-6 gap-y-2 border-t border-borde py-4 hover:bg-white/[.02] md:grid-cols-[2rem_1fr_14rem_5rem]">
            <span class="text-sm tabular-nums text-tenue">${p.num}</span>
            <span class="font-display text-lg font-semibold text-white group-hover:text-senal">${p.titulo}</span>
            <span class="flex items-center gap-1.5" aria-label="${n} de ${p.lecciones.length} lecciones">
              ${p.lecciones.map(l => piloto(estadoLeccion(p, l), 'h-2 w-2')).join('')}
            </span>
            <span class="text-sm tabular-nums text-tenue md:text-right">${n} de ${p.lecciones.length}<span class="sr-only"> (${pct}%)</span></span>
          </a>`;
      }).join('');

      return `
        <div class="mx-auto max-w-4xl space-y-12 pb-16">
          ${cabecera('Mi progreso', 'Lo que has completado y lo que te toca ahora.')}

          <dl class="grid grid-cols-2 gap-6 border-y border-borde py-5 sm:grid-cols-3">
            <div><dt class="text-sm text-tenue">Lecciones completadas</dt><dd class="mt-1 font-display text-3xl font-semibold tabular-nums text-white">${hechas}<span class="text-lg text-tenue"> de ${todas.length}</span></dd></div>
            <div><dt class="text-sm text-tenue">Pilares completados</dt><dd class="mt-1 font-display text-3xl font-semibold tabular-nums text-white">${pilaresHechos}<span class="text-lg text-tenue"> de ${PILARES.length}</span></dd></div>
          </dl>

          ${siguiente ? `
            <a href="#${siguiente.clave}" class="group block rounded-lg border border-senal/40 bg-senal/5 p-6 hover:border-senal">
              <span class="block text-sm font-medium text-senal">Tu siguiente lección</span>
              <span class="mt-1 block font-display text-2xl font-semibold text-white">${siguiente.t}</span>
              <span class="mt-1 block text-tenue">Pilar ${siguiente.pilar.num}, ${siguiente.pilar.titulo}</span>
            </a>` : `
            <p class="rounded-lg border border-ok/40 bg-ok/5 p-6 text-ok">Has completado todo el curso.</p>`}

          ${panelSync()}

          <section>
            <h2 class="font-display text-2xl font-semibold text-white">Por pilar</h2>
            <div class="mt-4 border-b border-borde">${filas}</div>
          </section>

          <button id="reiniciar" class="text-sm text-tenue underline underline-offset-4 hover:text-[#B91C1C]">Borrar mi progreso</button>
        </div>`;
    },
    init(raiz) {
      activarSync(raiz);
      const btn = raiz.querySelector('#reiniciar');
      btn.onclick = () => {
        if (btn.dataset.confirmar) { window.Curso.reiniciar(); mostrar(); return; }
        btn.dataset.confirmar = '1';
        btn.textContent = 'Pulsa otra vez para borrarlo todo';
        btn.classList.add('text-[#B91C1C]');
      };
    },
  };

  // ---------- Tecnologías ----------
  const ficha = (t) => `
    <details id="tec-${t.id}" class="tec group border-t border-borde" data-cat="${t.cat}" data-texto="${normalizar(t.nombre + ' ' + t.que + ' ' + t.cuando)}">
      <summary class="flex cursor-pointer list-none items-baseline gap-4 py-4 hover:bg-white/[.02]">
        <span class="w-56 shrink-0 font-display text-lg font-semibold text-white group-open:text-senal">${t.nombre}</span>
        <span class="flex-1 text-tenue">${t.que}</span>
        <span class="text-tenue transition-transform group-open:rotate-90" aria-hidden="true">›</span>
      </summary>
      <dl class="grid gap-4 pb-6 pl-0 sm:grid-cols-3 sm:pl-60">
        <div><dt class="text-sm font-medium text-ok">Cuándo usarla</dt><dd class="mt-1 leading-relaxed text-tinta/90">${t.cuando}</dd></div>
        <div><dt class="text-sm font-medium text-[#B91C1C]">Cuándo no</dt><dd class="mt-1 leading-relaxed text-tinta/90">${t.noCuando}</dd></div>
        <div><dt class="text-sm font-medium text-senal">Pídela así</dt><dd class="mt-1 leading-relaxed text-tinta/90">${t.prompt}</dd></div>
      </dl>
    </details>`;

  const tecnologias = {
    titulo: 'Tecnologías',
    html() {
      const porId = Object.fromEntries(TECNOLOGIAS.map(t => [t.id, t]));
      const recetas = RECETAS_TEC.map(r => `
        <li class="border-t border-borde py-4">
          <p class="font-display text-lg font-semibold text-white">${r.nombre}</p>
          <p class="mt-1 text-tenue">${r.nota}</p>
          <p class="mt-2 flex flex-wrap gap-2">${r.piezas.map(id => `<a href="#tecnologias/${id}" class="rounded border border-borde px-2 py-0.5 text-sm text-tinta hover:border-senal hover:text-senal">${porId[id].nombre}</a>`).join('')}</p>
        </li>`).join('');

      return `
        <div class="mx-auto max-w-5xl space-y-12 pb-16">
          ${cabecera('Tecnologías', 'No hace falta dominarlas: basta con saber qué es cada una, para qué sirve y cuándo pedirla. Así tus prompts dicen exactamente qué quieres, como los de un profesional.')}

          <section>
            <h2 class="font-display text-2xl font-semibold text-white">Recetas según el proyecto</h2>
            <p class="mt-1 text-tenue">Combinaciones típicas para no empezar de cero.</p>
            <ul class="mt-4 grid gap-x-10 border-b border-borde md:grid-cols-2">${recetas}</ul>
          </section>

          <section>
            <h2 class="font-display text-2xl font-semibold text-white">Catálogo</h2>
            <div class="mt-4 space-y-4">
              ${buscador('buscar-tec', 'Buscar: contraseñas, gráficos, base de datos…')}
              <div id="filtros" class="flex flex-wrap gap-2">
                <button data-cat="" class="filtro rounded-full border px-3 py-1 text-sm">Todas</button>
                ${CATEGORIAS_TEC.map(c => `<button data-cat="${c.id}" class="filtro rounded-full border px-3 py-1 text-sm">${c.nombre}</button>`).join('')}
              </div>
            </div>
            ${CATEGORIAS_TEC.map(c => `
              <div class="grupo-tec mt-8" data-cat="${c.id}">
                <h3 class="font-display text-xl font-semibold text-tenue">${c.nombre}</h3>
                <div class="mt-2 border-b border-borde">${TECNOLOGIAS.filter(t => t.cat === c.id).map(ficha).join('')}</div>
              </div>`).join('')}
            <p id="sin-resultados" class="mt-8 hidden text-tenue">Ninguna tecnología coincide. Prueba con otra palabra o quita el filtro.</p>
          </section>
        </div>`;
    },
    init(raiz, sub) {
      let cat = '';
      const input = raiz.querySelector('#buscar-tec');
      const aplicar = () => {
        const q = normalizar(input.value.trim());
        let visibles = 0;
        raiz.querySelectorAll('.tec').forEach(el => {
          const ver = (!cat || el.dataset.cat === cat) && (!q || el.dataset.texto.includes(q));
          el.hidden = !ver;
          if (ver) visibles++;
        });
        raiz.querySelectorAll('.grupo-tec').forEach(g => { g.hidden = !g.querySelector('.tec:not([hidden])'); });
        raiz.querySelector('#sin-resultados').classList.toggle('hidden', visibles > 0);
        raiz.querySelectorAll('.filtro').forEach(b => {
          const on = b.dataset.cat === cat;
          b.className = `filtro rounded-full border px-3 py-1 text-sm ${on ? 'border-senal bg-senal/10 text-white' : 'border-borde text-tenue hover:text-white'}`;
          b.setAttribute('aria-pressed', on);
        });
      };
      raiz.querySelectorAll('.filtro').forEach(b => (b.onclick = () => { cat = b.dataset.cat; aplicar(); }));
      input.oninput = aplicar;
      aplicar();
      // Enlace directo a una tecnología: #tecnologias/html
      if (sub) {
        const el = raiz.querySelector('#tec-' + sub);
        if (el) { el.open = true; el.scrollIntoView(); }
      }
    },
  };

  // ---------- Mis proyectos ----------
  const ESTADO_PROYECTO = {
    propuesta: ['pendiente', 'Propuesta'],
    'en-curso': ['listo', 'En curso'],
    terminado: ['hecho', 'Terminado'],
  };

  const proyectos = {
    titulo: 'Mis proyectos',
    html() {
      const tec = Object.fromEntries(TECNOLOGIAS.map(t => [t.id, t]));
      const pil = Object.fromEntries(PILARES.map(p => [p.id, p]));
      const fichas = PROYECTOS.map(pr => {
        const [est, txt] = ESTADO_PROYECTO[pr.estado];
        return `
          <article class="border-t border-borde py-8">
            <div class="flex flex-wrap items-baseline justify-between gap-3">
              <h2 class="font-display text-2xl font-semibold text-white">${pr.nombre}</h2>
              <span class="inline-flex items-center gap-2 text-sm text-tenue">${piloto(est)} ${txt}</span>
            </div>
            <dl class="mt-4 grid gap-x-10 gap-y-4 md:grid-cols-2">
              <div><dt class="text-sm font-medium text-tinta">Para quién</dt><dd class="mt-1 leading-relaxed text-tenue">${pr.cliente}</dd></div>
              <div><dt class="text-sm font-medium text-tinta">Problema que resuelve</dt><dd class="mt-1 leading-relaxed text-tenue">${pr.problema}</dd></div>
              <div><dt class="text-sm font-medium text-tinta">Solución</dt><dd class="mt-1 leading-relaxed text-tenue">${pr.solucion}</dd></div>
              <div><dt class="text-sm font-medium text-tinta">Cómo se cobra</dt><dd class="mt-1 leading-relaxed text-tenue">${pr.cobro}</dd></div>
            </dl>
            <div class="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm">
              <p><span class="text-tenue">Pilares que aplica:</span> ${pr.pilares.map(id => `<a href="#${id}" class="text-senal hover:underline">${pil[id].titulo}</a>`).join(', ')}</p>
              <p class="flex flex-wrap items-center gap-2"><span class="text-tenue">Tecnologías:</span>
                ${pr.tecnologias.map(id => `<a href="#tecnologias/${id}" class="rounded border border-borde px-2 py-0.5 text-tinta hover:border-senal hover:text-senal">${tec[id].nombre}</a>`).join('')}</p>
            </div>
          </article>`;
      }).join('');

      return `
        <div class="mx-auto max-w-4xl pb-16">
          ${cabecera('Mis proyectos', 'Productos reales que construiremos aplicando el curso, pensados desde el principio para poder venderse a clientes. Son propuestas: tú eliges por cuál empezar.')}
          <div class="mt-10 border-b border-borde">${fichas}</div>
        </div>`;
    },
  };

  // ---------- Laboratorio ----------
  const laboratorio = {
    titulo: 'Construyendo desde 0',
    html: () => `
      <div class="mx-auto max-w-3xl pb-16">
        ${cabecera('Laboratorio: construyendo desde 0', 'Describirás un proyecto con tus palabras y el laboratorio te devolverá su arquitectura de IA: estructura, modelo, conexiones, agentes, memoria y permisos.')}
        <p class="mt-10 rounded-lg border border-dashed border-borde p-8 text-tenue">Se construirá cuando los pilares tengan contenido, porque usará todo lo que enseñan. Mientras tanto, empieza por el <a href="#dia-cero" class="text-senal underline underline-offset-4">pilar 01</a>.</p>
      </div>`,
  };

  // ---------- Chuleta ----------
  const NOMBRE_PILAR = () => Object.fromEntries(PILARES.map(p => [p.id, p.titulo]));

  const chuleta = {
    titulo: 'Chuleta de comandos',
    html() {
      const np = NOMBRE_PILAR();
      return `
        <div class="mx-auto max-w-4xl space-y-10 pb-16">
          ${cabecera('Chuleta de comandos', 'Consulta rápida de Claude Code: comandos, atajos y archivos. Cada fila enlaza al pilar donde se explica a fondo.')}
          ${buscador('buscar-chuleta', 'Buscar: memoria, permisos, contexto…')}
          ${CHULETA.map(g => `
            <section class="grupo-ch">
              <h2 class="font-display text-2xl font-semibold text-white">${g.grupo}</h2>
              <ul class="mt-3 border-b border-borde">
                ${g.items.map(i => `
                  <li class="item-ch grid gap-x-6 gap-y-1 border-t border-borde py-3 sm:grid-cols-[16rem_1fr_9rem]" data-texto="${normalizar(i.c + ' ' + i.d)}">
                    <code class="font-mono text-[14px] text-senal">${i.c.replace(/</g, '&lt;')}</code>
                    <span class="text-tinta/90">${i.d}</span>
                    ${i.pilar ? `<a href="#${i.pilar}" class="text-sm text-tenue hover:text-senal sm:text-right">${np[i.pilar]}</a>` : '<span></span>'}
                  </li>`).join('')}
              </ul>
            </section>`).join('')}
          <p id="ch-vacio" class="hidden text-tenue">Nada coincide con tu búsqueda.</p>
        </div>`;
    },
    init(raiz) {
      const input = raiz.querySelector('#buscar-chuleta');
      input.oninput = () => {
        const q = normalizar(input.value.trim());
        let n = 0;
        raiz.querySelectorAll('.item-ch').forEach(li => { li.hidden = q && !li.dataset.texto.includes(q); if (!li.hidden) n++; });
        raiz.querySelectorAll('.grupo-ch').forEach(g => { g.hidden = !g.querySelector('.item-ch:not([hidden])'); });
        raiz.querySelector('#ch-vacio').classList.toggle('hidden', n > 0);
      };
    },
  };

  // ---------- Bitácora ----------
  const bitacora = {
    titulo: 'Bitácora',
    html() {
      const fecha = (f) => new Date(f + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
      const entradas = BITACORA.map((e, i) => `
        <li class="relative pb-10 pl-10">
          ${i < BITACORA.length - 1 ? '<span class="absolute bottom-0 left-[11px] top-6 w-px bg-borde" aria-hidden="true"></span>' : ''}
          <span class="absolute left-0 top-0 grid h-6 w-6 place-items-center rounded-full border border-borde bg-fondo text-xs tabular-nums text-tenue">${i + 1}</span>
          <p class="text-sm text-tenue"><time datetime="${e.fecha}">${fecha(e.fecha)}</time></p>
          <h2 class="mt-0.5 font-display text-2xl font-semibold text-white">${e.titulo}</h2>
          <ul class="mt-3 list-disc space-y-1 pl-5 leading-relaxed text-tinta/90 marker:text-borde">${e.hicimos.map(h => `<li>${h}</li>`).join('')}</ul>
          <p class="mt-3 max-w-[62ch] leading-relaxed text-tenue"><span class="text-tinta">Por qué:</span> ${e.porque}</p>
          <p class="mt-3 text-sm"><span class="text-tenue">Concepto practicado:</span> <span class="text-senal">${e.concepto}</span>${e.pilar ? ` <a href="#${e.pilar}" class="text-tenue underline underline-offset-4 hover:text-senal">(ver pilar)</a>` : ''}</p>
        </li>`).join('');
      return `
        <div class="mx-auto max-w-3xl pb-16">
          ${cabecera('Bitácora', 'Cómo estamos construyendo esta academia, paso a paso. Cada entrada es también un ejemplo real de lo que enseña el curso.')}
          <ol class="mt-12">${entradas}</ol>
        </div>`;
    },
  };

  // ---------- Fichas de consulta (se guardan en PDF con la impresión del navegador) ----------
  const fichas = {
    titulo: 'Fichas',
    html(sub) {
      const np = NOMBRE_PILAR();
      const f = FICHAS.find(x => x.id === sub);
      const fecha = (d) => new Date(d + 'T12:00:00').toLocaleDateString('es-ES', { day: 'numeric', month: 'long', year: 'numeric' });
      if (f) return `
        <article class="mx-auto max-w-4xl space-y-8 pb-16">
          <div class="no-imprimir flex flex-wrap items-center justify-between gap-3">
            <a href="#fichas" class="text-sm text-tenue hover:text-senal">← Todas las fichas</a>
            <button type="button" id="ficha-pdf" class="rounded-md bg-senal px-4 py-2 text-sm font-medium text-[#FFFFFF] hover:bg-senal/90">Descargar PDF</button>
          </div>
          <header class="border-b border-borde pb-5">
            <p class="text-sm text-tenue">Ficha de consulta · ${np[f.pilar] || ''}</p>
            <h1 class="mt-1 font-display text-4xl font-semibold leading-tight text-white">${f.titulo}</h1>
            <p class="mt-2 max-w-[62ch] leading-relaxed text-tinta/90">${f.resumen}</p>
          </header>
          ${f.cuerpo()}
          <footer class="border-t border-borde pt-4 text-xs text-tenue">
            Academia de IA · Curso Claude · actualizada el ${fecha(f.actualizada)}
            <span class="no-imprimir"> · <a href="#${f.pilar}/${f.leccion}" class="underline underline-offset-4 hover:text-senal">ver la lección completa</a></span>
          </footer>
          <p class="no-imprimir text-sm text-tenue">Al pulsar <span class="text-tinta">Descargar PDF</span> se abre la ventana de impresión: elige <span class="text-tinta">Guardar como PDF</span> como impresora.</p>
        </article>`;
      return `
        <div class="mx-auto max-w-4xl space-y-8 pb-16">
          ${cabecera('Fichas', 'Resúmenes de una o dos páginas para guardar en PDF y tener a mano: en el trabajo, antes de una reunión o para repasar sin abrir la web.')}
          <ul class="border-b border-borde">
            ${FICHAS.map(x => `
              <li class="border-t border-borde">
                <a href="#fichas/${x.id}" class="group grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[minmax(0,1fr)_12rem]">
                  <span>
                    <span class="block font-display text-xl font-semibold text-white group-hover:text-senal">${x.titulo}</span>
                    <span class="block text-sm leading-relaxed text-tinta/90">${x.resumen}</span>
                  </span>
                  <span class="text-sm text-tenue sm:text-right">${np[x.pilar] || ''}<span class="block">Actualizada el ${fecha(x.actualizada)}</span></span>
                </a>
              </li>`).join('')}
          </ul>
          <p class="text-sm text-tenue">Las fichas se generan desde la propia web: si una lección cambia, su PDF sale ya actualizado.</p>
        </div>`;
    },
    init(raiz) {
      const b = raiz.querySelector('#ficha-pdf');
      if (b && window.Sync && window.Sync.enClaude) {
        b.outerHTML = '<p class="text-sm text-tenue">Para descargar el PDF, abre esta ficha en la versión local (index.html): desde claude.ai no se puede imprimir.</p>';
      } else if (b) b.onclick = () => window.print();
      window.Piezas.activar(raiz, 'ficha');
    },
  };

  // ---------- Recámara: todos los prompts de arquitecto y su vocabulario ----------
  // Lee los prompts de cada lección (window.LECCIONES[clave].datos.RECAMARA): una sola fuente.
  const promptsRecamara = () => PILARES.flatMap(p => p.lecciones.flatMap(l => {
    const r = window.LECCIONES[`${p.id}/${l.id}`]?.datos?.RECAMARA || [];
    return r.map(x => ({ ...x, pilar: p, leccion: l }));
  }));
  const recamaraSeccion = {
    titulo: 'Recámara de prompts',
    html(sub) {
      const { promptRecamara } = window.Piezas;
      const todos = promptsRecamara();
      const pestana = (href, texto, on) => `<a href="${href}" class="rounded-md px-3 py-1.5 text-sm ${on ? 'bg-senal text-fondo' : 'border border-borde text-tinta hover:border-senal/60'}">${texto}</a>`;
      const barra = `<nav class="flex flex-wrap gap-2" aria-label="Recámara">${pestana('#recamara', `Prompts (${todos.length})`, sub !== 'vocabulario')}${pestana('#recamara/vocabulario', `Vocabulario (${GLOSARIO.length})`, sub === 'vocabulario')}</nav>`;
      const intro = cabecera('Recámara de prompts', 'Los prompts de arquitecto de todas las lecciones, listos para copiar cuando empieces un proyecto real. Lo resaltado es vocabulario profesional: úsalo hasta que te salga solo.');

      if (sub === 'vocabulario') {
        const usos = (id) => todos.filter(p => p.texto.includes(`|${id}]]`));
        const lista = [...GLOSARIO].sort((a, b) => a.t.localeCompare(b.t, 'es'));
        return `
          <div class="mx-auto max-w-4xl space-y-8 pb-16">
            ${intro}
            ${barra}
            <ul class="divide-y divide-borde border-y border-borde">
              ${lista.map(g => `
                <li class="grid gap-x-6 gap-y-1 py-4 sm:grid-cols-[14rem_minmax(0,1fr)]">
                  <p class="font-display text-xl font-semibold leading-tight text-white">${g.t}</p>
                  <div class="space-y-1 text-sm leading-relaxed">
                    <p class="text-tinta">${g.significa}</p>
                    <p class="text-tinta/90"><span class="text-tenue">Así suena:</span> <span class="font-mono text-[12.5px] text-white">“${g.ejemplo}”</span></p>
                    ${usos(g.id).length ? `<p class="text-tenue">Aparece en: ${usos(g.id).map(p => `<a href="#recamara" class="text-senal underline underline-offset-4">${p.titulo}</a>`).join(' · ')}</p>` : ''}
                  </div>
                </li>`).join('')}
            </ul>
          </div>`;
      }

      const pilares = PILARES.filter(p => todos.some(x => x.pilar === p));
      return `
        <div class="mx-auto max-w-4xl space-y-8 pb-16">
          ${intro}
          ${barra}
          ${pilares.length > 1 ? `
          <div class="flex flex-wrap gap-2" role="group" aria-label="Filtrar por pilar">
            <button type="button" data-rc-filtro="" class="rc-filtro rounded-full border border-senal px-3 py-1 text-sm text-senal">Todos</button>
            ${pilares.map(p => `<button type="button" data-rc-filtro="${p.id}" class="rc-filtro rounded-full border border-borde px-3 py-1 text-sm text-tinta hover:border-senal/60">${p.num} · ${p.titulo}</button>`).join('')}
          </div>` : ''}
          <div class="space-y-4">
            ${todos.map(x => `<div data-rc-pilar="${x.pilar.id}">${promptRecamara(x, `<p class="text-xs text-tenue">Pilar ${x.pilar.num} · <a href="#${x.pilar.id}/${x.leccion.id}" class="hover:text-senal">${x.leccion.t}</a></p>`)}</div>`).join('')}
          </div>
          <p class="text-sm text-tenue">La recámara crece con cada lección renovada.</p>
        </div>`;
    },
    init(raiz) {
      window.Piezas.activar(raiz, 'recamara');
      raiz.querySelectorAll('.rc-filtro').forEach(b => (b.onclick = () => {
        raiz.querySelectorAll('.rc-filtro').forEach(x => { const on = x === b; x.classList.toggle('border-senal', on); x.classList.toggle('text-senal', on); x.classList.toggle('border-borde', !on); });
        raiz.querySelectorAll('[data-rc-pilar]').forEach(c => c.classList.toggle('hidden', !!b.dataset.rcFiltro && c.dataset.rcPilar !== b.dataset.rcFiltro));
      }));
    },
  };

  return { progreso, tecnologias, proyectos, laboratorio, chuleta, bitacora, fichas, recamara: recamaraSeccion };
})();
