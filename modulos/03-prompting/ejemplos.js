// Pilar 03, lección "Ejemplos que enseñan y un conjunto de referencia para medir" (formato v2)
// Fuentes: guía oficial "Prompting best practices" (Use examples effectively) y guía oficial de auditoría de prompts. Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, dondeVa, construimos, hazloAhora, plantilla, versionCliente, piezaInsignia, repaso } = window.Piezas;

  const CANDIDATOS = [
    { t: 'El sueldo no ha subido en tres años.', tema: 'salario', rasgos: ['salario'] },
    { t: 'Me pagan poco.', tema: 'salario', rasgos: ['salario'] },
    { t: 'Genial, otra reorganización más.', tema: 'liderazgo', rasgos: ['liderazgo', 'ironia'] },
    { t: 'Con el teletrabajo rindo más, pero el salario no compensa la subida de precios.', tema: 'salario (2.º: teletrabajo)', rasgos: ['salario', 'teletrabajo', 'dos'] },
    { t: 'Mi responsable nunca da feedback.', tema: 'liderazgo', rasgos: ['liderazgo'] },
    { t: 'El salario está bien, no me quejo.', tema: 'salario', rasgos: ['salario', 'positivo'] },
    { t: 'Más cursos de Excel avanzado, por favor.', tema: 'formación', rasgos: ['formacion'] },
    { t: 'Turnos imposibles en temporada alta.', tema: 'carga de trabajo', rasgos: ['carga'] },
  ];

  const LUGARES = [
    { id: 'ejemplos', donde: 'Ejemplos', ruta: '&lt;ejemplos&gt; en prompts/clasificar_comentarios.md', quien: 'Enseñan el criterio dentro del prompt.', cuando: '3 a 5, variados, y cubriendo los casos difíciles. Son la señal más fuerte del prompt: Claude imita su longitud, tono y forma.' },
    { id: 'referencia', donde: 'Conjunto de referencia', ruta: 'datos/ficticios/referencia.csv', quien: 'Comentarios etiquetados a mano por ti. Nunca entran en el prompt.', cuando: 'Es tu examen: cada cambio de prompt se mide contra él.' },
    { id: 'evaluar', donde: 'Script de evaluación', ruta: 'src/evaluar.py', quien: 'Ejecuta el prompt sobre la referencia y da el % de acierto y los fallos.', cuando: 'Antes y después de cada cambio. Así se mejora un prompt con datos y no con impresiones.' },
  ];

  const EJEMPLOS_PROMPT = `<ejemplos>
<ejemplo>
Comentario: "Genial, otra reorganización más."
Tema: liderazgo
Por qué: es irónico; critica cómo se dirigen los cambios, no los cambios en sí.
</ejemplo>
<ejemplo>
Comentario: "Con el teletrabajo rindo más, pero el salario no compensa la subida de precios."
Tema: salario · Segundo tema: teletrabajo
Por qué: la queja principal es el salario; el teletrabajo se valora en positivo.
</ejemplo>
<ejemplo>
Comentario: "El salario está bien, no me quejo."
Tema: salario
Por qué: un comentario positivo también tiene tema.
</ejemplo>
<ejemplo>
Comentario: "Más cursos de Excel avanzado, por favor."
Tema: formación
</ejemplo>
</ejemplos>`;

  window.LECCIONES['prompting/ejemplos'] = {
    html: () => `
      ${encargo({
        cita: 'He cambiado el prompt y ahora “parece” que clasifica mejor. ¿Cómo lo sé de verdad?',
        quien: 'Tú, afinando la clasificación de comentarios.',
        texto: 'Dos ideas que separan a quien juega con prompts de quien construye sistemas. La primera: unos pocos ejemplos bien elegidos enseñan el criterio mejor que cualquier explicación. La segunda: un prompt solo mejora si lo mides contra un examen fijo, un conjunto de referencia que tú has etiquetado a mano.',
      })}

      <section class="space-y-4">
        ${apartado('Ejemplos para enseñar, referencia para medir')}
        ${dondeVa(LUGARES, ['ejemplos', 'referencia'], '<span class="text-white">La regla que no se puede romper:</span> los comentarios del conjunto de referencia nunca se usan como ejemplos del prompt. Sería como dar las respuestas del examen: el acierto subiría sin que el prompt mejorara.')}
      </section>

      <section class="space-y-4">
        ${apartado('Elige tus cuatro ejemplos')}
        <p class="max-w-[62ch] text-sm leading-relaxed text-tenue">La guía oficial pide ejemplos relevantes y diversos, que cubran los casos difíciles y no enseñen patrones que no querías. Elige cuatro.</p>
        <div class="rounded-lg border border-borde bg-panel p-5">
          <div id="ej-lista" class="grid gap-2 md:grid-cols-2"></div>
          <p id="ej-nota" class="mt-4 min-h-[3rem] text-sm leading-relaxed" aria-live="polite"></p>
        </div>
      </section>

      ${caja('Lo que la guía oficial advierte sobre los ejemplos', `
        <p><span class="text-white">Claude imita lo que ve:</span> si tus cuatro ejemplos son de salario, tenderá a ver salario en todas partes; si todos son cortos, sus explicaciones serán cortas.</p>
        <p><span class="text-white">Varios, no uno:</span> un único “ejemplo perfecto” se copia demasiado. Mejor 3-5 variados, marcados como ilustrativos y envueltos en ${codigo('&lt;ejemplo&gt;')}.</p>
        <p><span class="text-white">Solo donde aportan:</span> no hace falta enseñar lo que el modelo ya hace bien. Los ejemplos rinden en los casos difíciles: ironía, dos temas, comentarios positivos.</p>
      `)}

      ${construimos({
        titulo: 'Tu primer conjunto de referencia y la medición antes y después',
        tiempo: '45 min',
        donde: 'En people-analytics, con Claude Code y Excel. Es la lección más importante del pilar: aquí empiezas a medir.',
        pasos: [
          { t: 'Prepara 30 comentarios para etiquetar', copiar: 'Elige 30 comentarios variados de datos/procesados/comentarios_para_ia.csv (de todos los temas, algunos ambiguos, alguno irónico) y crea datos/ficticios/referencia.csv con id_respuesta, comentario y una columna tema_correcto vacía. No la rellenes tú.', espera: 'Un CSV de 30 filas con la última columna vacía.' },
          { t: 'Etiquétalos tú, a mano', detalle: 'Ábrelo en Excel y rellena tema_correcto con tu criterio de experto en RR. HH. Este es el paso que ninguna IA puede hacer por ti: el examen refleja tu criterio.', espera: '30 comentarios con el tema correcto según tú. Unos 15 minutos.' },
          { t: 'Escribe el evaluador', copiar: 'Escribe src/evaluar.py que clasifique los comentarios de datos/ficticios/referencia.csv con el prompt de prompts/clasificar_comentarios.md, compare con tema_correcto y muestre el porcentaje de acierto y la lista de fallos (comentario, tema esperado, tema obtenido). Si no hay clave de API, haz la clasificación tú en esta sesión siguiendo el prompt al pie de la letra y calcula el acierto con Python.', espera: 'Un porcentaje de acierto de la versión actual. Apúntalo: es tu línea base.' },
          { t: 'Añade los ejemplos al prompt', detalle: 'Pega el bloque de ejemplos de abajo en prompts/clasificar_comentarios.md, entre <temas> e <instrucciones>. Comprueba que ninguno de sus comentarios está en referencia.csv.', espera: 'El prompt tiene cuatro ejemplos variados y ninguno pertenece al examen.' },
          { t: 'Mide otra vez y decide', copiar: 'Ejecuta de nuevo src/evaluar.py. Compara el acierto con la línea base y dime qué fallos se han corregido y si ha aparecido alguno nuevo.', espera: 'Dos porcentajes y un análisis de fallos. Si mejora, haz commit poniendo el acierto en el mensaje; si empeora, revisa qué patrón han enseñado los ejemplos.' },
        ],
      })}

      ${plantilla('Plantilla: bloque de ejemplos para la clasificación', EJEMPLOS_PROMPT, 'Cuatro ejemplos de casos difíciles: ironía, dos temas, positivo y un tema poco frecuente.')}

      ${hazloAhora({
        minutos: 20,
        texto: 'Piensa en una tarea repetitiva de tu trabajo en la que uses o quieras usar la IA (clasificar motivos de baja, revisar descripciones de puesto…). Etiqueta a mano diez casos reales con tu criterio y guárdalos. Aunque aún no los uses, ya tienes el examen con el que medir cualquier prompt para esa tarea.',
        entregable: 'tu primer conjunto de referencia de un caso real de la empresa.',
      })}

      ${versionCliente('“Nuestro clasificador acierta un 92 % frente a una muestra etiquetada por vuestro propio equipo” es una frase que vende. Y el conjunto de referencia etiquetado con el cliente es también la forma de acordar qué significa “bien hecho”.')}

      ${piezaInsignia('El Copiloto ya se mide: conjunto de referencia de 30 comentarios etiquetados por ti, evaluador automático y un prompt con ejemplos cuyo acierto conoces.')}

      ${repaso([
        { p: '¿Cuántos ejemplos y cómo deben ser?', r: 'Entre 3 y 5, relevantes y variados, cubriendo los casos difíciles, cada uno en su etiqueta.' },
        { p: '¿Por qué los comentarios de referencia nunca van como ejemplos?', r: 'Porque el acierto subiría sin que el prompt mejorase: sería dar las respuestas del examen.' },
        { p: '¿Qué es un conjunto de referencia y quién lo etiqueta?', r: 'Un examen fijo de casos con la respuesta correcta, etiquetado a mano por quien tiene el criterio experto: tú.' },
        { p: 'Si todos tus ejemplos son de salario, ¿qué pasará?', r: 'Que Claude tenderá a ver salario en más comentarios: imita los patrones de los ejemplos.' },
      ])}

      ${fuente('guía oficial “Prompting best practices”, sección “Use examples effectively”, y guía oficial de auditoría de prompts (ejemplos variados frente al “ejemplo perfecto”), consultadas en noviembre de 2026.')}
    `,

    init(raiz) {
      const $ = (s) => raiz.querySelector(s);
      const elegidos = new Set();
      $('#ej-lista').innerHTML = CANDIDATOS.map((c, i) => `
        <label class="flex cursor-pointer gap-3 rounded-md border border-borde p-3 text-sm hover:border-tenue/60">
          <input type="checkbox" data-i="${i}" class="mt-0.5 accent-[#C2410C]">
          <span><span class="text-white">“${c.t}”</span><span class="block text-xs text-tenue">${c.tema}</span></span></label>`).join('');
      const evaluar = () => {
        const sel = [...elegidos].map(i => CANDIDATOS[i]);
        const rasgos = new Set(sel.flatMap(c => c.rasgos));
        const temas = new Set(sel.map(c => c.tema.split(' ')[0]));
        const n = $('#ej-nota');
        if (sel.length < 4) { n.textContent = `Llevas ${sel.length} de 4.`; n.className = 'mt-4 min-h-[3rem] text-sm leading-relaxed text-tenue'; return; }
        const avisos = [];
        if (elegidos.has(0) && elegidos.has(1)) avisos.push('“El sueldo no ha subido” y “Me pagan poco” enseñan lo mismo: uno sobra');
        if (!rasgos.has('ironia')) avisos.push('falta un caso irónico, el más difícil');
        if (!rasgos.has('dos')) avisos.push('falta un comentario con dos temas');
        if (temas.size < 3) avisos.push('pocos temas distintos: Claude podría ver ese tema en todas partes');
        if (sel.filter(c => c.tema.startsWith('salario')).length >= 3) avisos.push('demasiado salario');
        n.textContent = avisos.length ? `Mejorable: ${avisos.join('; ')}.` : 'Buena selección: variada, sin duplicados y con los casos difíciles (ironía, dos temas).';
        n.className = `mt-4 min-h-[3rem] text-sm leading-relaxed ${avisos.length ? 'text-[#B91C1C]' : 'text-ok'}`;
      };
      raiz.querySelectorAll('#ej-lista input').forEach(c => (c.onchange = () => {
        const i = +c.dataset.i;
        if (c.checked && elegidos.size >= 4) { c.checked = false; return; }
        c.checked ? elegidos.add(i) : elegidos.delete(i);
        evaluar();
      }));
      evaluar();
    },
  };
})();
