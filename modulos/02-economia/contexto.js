// Pilar 02, lección "La ventana de contexto: la mesa de trabajo de Claude" (formato v2)
// Fuente: code.claude.com/docs/en/context-window (ver docs/fuentes.md)

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, decide, construimos, hazloAhora, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const MESA = [
    { id: 'inicio', donde: 'Antes de que escribas nada', ruta: 'prompt del sistema, CLAUDE.md, MEMORY.md, descripciones de skills y herramientas', quien: 'Se carga solo al empezar.', cuando: 'Es el “coste fijo” de cada sesión. Por eso CLAUDE.md debe ser corto.' },
    { id: 'archivos', donde: 'Lo que Claude lee', ruta: 'archivos, salidas de comandos, reglas con paths', quien: 'Entra cada vez que Claude abre algo.', cuando: 'Aquí es donde un analista de datos se juega la mesa: leer un CSV de 12.000 filas la llena.' },
    { id: 'conversacion', donde: 'La conversación', ruta: 'tus mensajes y sus respuestas', quien: 'Crece con cada intercambio.', cuando: 'Cada mensaje nuevo viaja con todo lo anterior.' },
    { id: 'subagente', donde: 'Fuera de tu mesa: un subagente', ruta: 'su propia ventana de contexto', quien: 'Lee lo pesado en su mesa y te devuelve solo el resumen.', cuando: 'Para investigar mucho sin llenar la tuya (pilar 05).' },
  ];

  // Simulador: cifras ilustrativas (orden de magnitud), basadas en el ejemplo de la documentación
  const ACCIONES = [
    { id: 'inicio', t: 'Empezar la sesión', tok: 9000, nota: 'Coste fijo: sistema, CLAUDE.md, memoria y descripciones de skills.' },
    { id: 'csv300', t: 'Leer plantilla.csv entera (300 filas)', tok: 15000, nota: 'Un archivo pequeño: se nota, pero cabe.' },
    { id: 'csv12k', t: 'Leer la exportación real entera (12.000 filas)', tok: 480000, nota: 'Media mesa ocupada por filas que Claude no necesita ver: para calcular, basta con que Python las lea.' },
    { id: 'python', t: 'Pedir a Python un resumen por departamento', tok: 1500, nota: 'Python lee las 12.000 filas fuera de la mesa; a Claude solo le llega la tabla resumen.' },
    { id: 'charla', t: 'Conversar 20 mensajes más', tok: 12000, nota: 'La conversación crece, y cada mensaje reenvía todo lo anterior.' },
  ];

  window.LECCIONES['economia/contexto'] = {
    html: () => `
      ${encargo({
        cita: 'Le pasé a Claude la exportación de plantilla de cinco años. A media tarde iba lento, se le olvidaban cosas que le había dicho y el límite de uso se me acabó antes de lo normal.',
        quien: 'Tú, la primera vez que trabajas con un fichero grande.',
        texto: 'No es un fallo de Claude: es la mesa de trabajo. Todo lo que Claude ve en una sesión ocupa sitio en su ventana de contexto, y cada mensaje nuevo se envía con todo lo que hay encima. La habilidad clave de un analista que trabaja con IA es decidir qué sube a la mesa y qué se queda en Python.',
      })}

      <section class="space-y-4">
        ${apartado('Qué ocupa la mesa')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Los modelos actuales tienen una ventana de <span class="text-white">1 millón de tokens</span>. Parece infinita, pero la documentación es clara: la conversación vieja desplaza a los archivos que necesitas después y <span class="text-white">cuesta tokens en cada mensaje</span>.</p>
        ${dondeVa(MESA, 'archivos', `<span class="text-white">La regla del analista:</span> Claude no necesita ver los datos para analizarlos. Necesita saber su forma (columnas, tipos) y recibir los resultados. El cálculo sobre las filas lo hace Python, fuera de la mesa.`)}
      </section>

      <section class="space-y-4">
        ${apartado('La mesa, en vivo')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">Pulsa acciones y mira cuánto ocupan y cuánto cuesta, después, cada mensaje (con Sonnet 5.5, a $${MODELOS.find(m => m.id === 'sonnet').entrada} por millón de tokens de entrada, sin contar el descuento de caché). Cifras ilustrativas.</p>
        <div class="grid rounded-lg border border-borde bg-panel lg:grid-cols-[17rem_minmax(0,1fr)]">
          <div class="min-w-0 space-y-2 p-5">
            ${ACCIONES.map(a => `<button type="button" data-ac="${a.id}" class="block w-full rounded-md border border-borde px-3 py-1.5 text-left text-sm text-tinta/90 hover:border-senal">${a.t}</button>`).join('')}
            <button id="cx-reset" type="button" class="pt-1 text-sm text-tenue underline underline-offset-4 hover:text-white">Empezar de nuevo</button>
          </div>
          <div class="min-w-0 border-t border-borde p-5 lg:border-l lg:border-t-0">
            <div class="flex justify-between text-sm"><span class="text-tenue">Mesa ocupada</span><span id="cx-total" class="tabular-nums text-white"></span></div>
            <div class="mt-1 h-2 bg-borde"><div id="cx-barra" class="h-2 bg-senal transition-[width] duration-300" style="width:0%"></div></div>
            <p class="mt-3 text-sm"><span class="text-tenue">Cada mensaje que envíes ahora reenvía la mesa y cuesta unos</span> <span id="cx-msg" class="font-medium tabular-nums text-white"></span></p>
            <ul id="cx-log" class="mt-4 space-y-1.5 text-sm"></ul>
          </div>
        </div>
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿lo lee Claude o lo procesa Python?')}
        ${decide({
          id: 'contexto',
          titulo: 'Seis tareas con datos de RR. HH.',
          opciones: { claude: 'Que lo lea Claude', python: 'Que lo procese Python y Claude vea el resultado' },
          casos: [
            { s: 'Calcular la plantilla media por departamento de 12.000 filas.', ok: 'python', por: 'Es un cálculo exacto sobre muchas filas: Python lo hace sin error y sin ocupar la mesa.' },
            { s: 'Entender qué columnas tiene la exportación nueva del HRIS.', ok: 'claude', por: 'Basta con que lea la cabecera y unas pocas filas: poco contexto, y es justo lo que necesita saber.' },
            { s: 'Revisar el diccionario de KPI antes de escribir el código.', ok: 'claude', por: 'Es un documento corto y es conocimiento que debe tener en la mesa.' },
            { s: 'Encontrar los empleados con fecha de baja anterior a la de alta.', ok: 'python', por: 'Una validación fila a fila: Python la hace exacta; Claude escribe el código y lee solo los casos encontrados.' },
            { s: 'Redactar las conclusiones del informe a partir de la tabla de KPI.', ok: 'claude', por: 'Es trabajo de criterio sobre un resultado ya pequeño: ahí la IA aporta.' },
            { s: 'Buscar patrones en cinco años de bajas.', ok: 'python', por: 'Python agrega (por año, departamento, antigüedad) y Claude interpreta las tablas resultantes.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Comprobamos con /context la diferencia entre leer y procesar',
        tiempo: '15 min',
        donde: 'En tu proyecto people-analytics, con Claude Code.',
        pasos: [
          { t: 'Mira la mesa al empezar', detalle: 'Abre una sesión nueva y escribe:', copiar: '/context', espera: 'Un desglose por categorías (sistema, archivos de memoria, herramientas…) y el total usado. Apunta el total.' },
          { t: 'Haz que Claude lea el archivo entero', copiar: 'Lee entero datos/ficticios/comentarios_clima.csv y dime cuántos comentarios hay por departamento.', espera: 'Te da la tabla. Ahora escribe /context otra vez: el total ha subido mucho.' },
          { t: 'Empieza de cero con /clear y hazlo al estilo analista', copiar: 'Sin leer el CSV en el chat, escribe y ejecuta un script de Python que cuente los comentarios por departamento y enséñame solo la tabla resultante.', espera: 'La misma tabla. Escribe /context: el total ha subido mucho menos. Mismo resultado, una fracción de la mesa.' },
          { t: 'Conviértelo en regla del proyecto', detalle: 'Añade esta línea a la sección “Cómo trabajamos” de tu CLAUDE.md:', copiar: '- No leas archivos de datos completos en el chat: procésalos con Python y muéstrame solo resultados agregados.', espera: 'A partir de ahora, Claude trabajará así por defecto en este proyecto.' },
        ],
      })}

      ${hazloAhora({
        minutos: 15,
        texto: 'En el Claude.ai de tu empresa, la próxima vez que vayas a subir una exportación grande, prepara antes una tabla dinámica agregada (por mes y departamento, por ejemplo) y sube esa en su lugar. Compara la respuesta con la que obtendrías subiendo el fichero entero: suele ser igual de útil, más rápida y sin datos individuales.',
        entregable: 'un hábito que ahorra límite de uso y protege datos personales a la vez: agregar antes de subir.',
      })}

      ${caja('Pensar a escala', `
        <p><span class="text-white">En el Copiloto,</span> ninguna etapa le pasará filas a Claude: Python carga, limpia y calcula; Claude recibe tablas pequeñas y redacta. Es más barato, más rápido y más fácil de auditar.</p>
        <p><span class="text-white">Con datos personales,</span> esta regla también es de privacidad: lo que no sube a la mesa no se envía al modelo.</p>
      `)}

      ${versionCliente('“Tus datos no salen enteros hacia la IA: se procesan en tu entorno y solo se envían resultados agregados.” Es una frase que tranquiliza a cualquier responsable de protección de datos, y es verdad gracias a esta arquitectura.')}

      ${piezaInsignia('Regla de arquitectura del Copiloto: Python procesa las filas, Claude ve resúmenes. Escrita en CLAUDE.md y comprobada con /context.')}

      ${repaso([
        { p: '¿Por qué una conversación larga encarece cada mensaje nuevo?', r: 'Porque cada mensaje se envía con todo el contexto acumulado encima: la mesa entera viaja en cada petición.' },
        { p: '¿Qué comando de Claude Code muestra cuánto ocupa la mesa?', r: '/context, con un desglose por categorías.' },
        { p: 'Tienes 12.000 filas y quieres la rotación por departamento. ¿Qué ve Claude?', r: 'La forma de los datos y la tabla resultante. El cálculo fila a fila lo hace Python, fuera del contexto.' },
      ])}

      ${fuente('documentación oficial de Claude Code, “Explore the context window” (code.claude.com/docs/en/context-window), consultada en noviembre de 2026. Cifras del simulador ilustrativas.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const precio = MODELOS.find(m => m.id === 'sonnet').entrada;
      let total = 0, log = [];
      const pintar = () => {
        $('#cx-total').textContent = `${total.toLocaleString('es-ES')} tokens de ${CONTEXTO_TOKENS.toLocaleString('es-ES')}`;
        $('#cx-barra').style.width = Math.min(100, total / CONTEXTO_TOKENS * 100) + '%';
        $('#cx-barra').className = `h-2 transition-[width] duration-300 ${total > CONTEXTO_TOKENS / 3 ? 'bg-[#B91C1C]' : 'bg-senal'}`;
        $('#cx-msg').textContent = '$' + (total / 1e6 * precio).toFixed(3).replace('.', ',');
        $('#cx-log').innerHTML = log.map(([t, n, nota]) => `<li class="rounded-md border border-borde bg-fondo px-3 py-2"><span class="text-white">${t}</span> <span class="tabular-nums text-tenue">+${n.toLocaleString('es-ES')}</span><span class="block text-xs text-tenue">${nota}</span></li>`).join('') || '<li class="text-tenue">La mesa está vacía.</li>';
      };
      raiz.querySelectorAll('[data-ac]').forEach(b => (b.onclick = () => {
        const a = ACCIONES.find(x => x.id === b.dataset.ac);
        total += a.tok; log.unshift([a.t, a.tok, a.nota]); pintar();
      }));
      $('#cx-reset').onclick = () => { total = 0; log = []; pintar(); };
      pintar();
    },
  };
})();
