// Pilar 02, lección "Elegir modelo según la tarea" (formato v2)
// Precios y modelos: js/datos/modelos.js (referencia oficial de la API). Ver docs/fuentes.md.

(function () {
  const { encargo, apartado, caja, codigo, fuente, decide, construimos, hazloAhora, versionCliente, piezaInsignia, repaso } = window.Piezas;

  // Trabajo de referencia: 3.000 comentarios, lotes de 50, ~55 tokens por comentario, 60 de respuesta
  const TRABAJO = { entrada: 3000 * 55 + 60 * 600, salida: 3000 * 60 };
  const coste = (m) => TRABAJO.entrada / 1e6 * m.entrada + TRABAJO.salida / 1e6 * m.salida;

  window.LECCIONES['economia/modelos'] = {
    html: () => {
      const max = Math.max(...MODELOS.map(coste));
      return `
      ${encargo({
        cita: 'Pongo siempre el modelo más potente, por si acaso. ¿Hago mal?',
        quien: 'Tú, preparando el análisis de la encuesta.',
        texto: 'Para escribir el informe del comité, quizá no. Para clasificar 3.000 comentarios en ocho temas, estás pagando a un catedrático para que ordene fichas. Elegir modelo por tarea es la palanca de coste más grande que tienes, y no exige renunciar a calidad: exige medirla.',
      })}

      <section class="space-y-4">
        ${apartado('Cuatro modelos, cuatro usos')}
        <div class="overflow-x-auto rounded-lg border border-borde bg-panel">
          <table class="w-full min-w-[40rem] text-left text-sm">
            <thead class="text-tenue"><tr class="border-b border-borde"><th class="p-3 font-medium">Modelo</th><th class="p-3 font-medium">$ / millón (entrada · salida)</th><th class="p-3 font-medium">Para</th></tr></thead>
            <tbody class="text-tinta/90">${MODELOS.map(m => `<tr class="border-b border-borde last:border-0"><td class="p-3 font-medium text-white">${m.nombre}</td><td class="p-3 tabular-nums">$${String(m.entrada).replace('.', ',')} · $${String(m.salida).replace('.', ',')}</td><td class="p-3">${m.para}</td></tr>`).join('')}</tbody>
          </table>
        </div>
        <p class="text-xs text-tenue">Precios oficiales de la API a ${MODELOS_FECHA}. Todos con 1 millón de tokens de contexto. Haiku: precio para peticiones de hasta 100K tokens.</p>

        <div class="rounded-lg border border-borde bg-panel p-5">
          <p class="font-medium text-white">El mismo trabajo con cada modelo</p>
          <p class="text-sm text-tenue">Clasificar los 3.000 comentarios en lotes de 50 (estimación).</p>
          <ul class="mt-4 space-y-3">
            ${MODELOS.map(m => `<li class="grid grid-cols-[6.5rem_minmax(0,1fr)_4.5rem] items-center gap-3 text-sm">
              <span class="text-white">${m.nombre}</span>
              <span class="h-2.5 bg-borde"><span class="block h-2.5 bg-senal" style="width:${Math.max(1, coste(m) / max * 100)}%"></span></span>
              <span class="text-right tabular-nums text-white">$${coste(m).toFixed(2).replace('.', ',')}</span></li>`).join('')}
          </ul>
        </div>

        ${caja('Cómo elige un arquitecto', `
          <p><span class="text-white">1. Fija la calidad con el modelo capaz.</span> Haz la tarea con un modelo potente sobre una muestra y revisa el resultado: esa es tu referencia.</p>
          <p><span class="text-white">2. Prueba uno más barato con la misma muestra.</span> Si mantiene la calidad, baja. Si no, quédate.</p>
          <p><span class="text-white">3. Mide el coste por tarea terminada, no por petición.</span> Un modelo barato que se equivoca y obliga a repetir no es barato. (Es la recomendación oficial de Anthropic.)</p>
          <p><span class="text-white">Y una palanca más fina:</span> en la API, el parámetro ${codigo('effort')} regula cuánto piensa un mismo modelo. En Opus 5.5 su valor por defecto es “medium”.</p>
        `)}
      </section>

      <section class="space-y-4">
        ${apartado('Entrénalo: ¿qué modelo para cada tarea?')}
        ${decide({
          id: 'modelos',
          titulo: 'Seis tareas del Copiloto',
          opciones: Object.fromEntries(MODELOS.map(m => [m.id, m.nombre])),
          casos: [
            { s: 'Clasificar 3.000 comentarios en ocho temas fijos.', ok: 'haiku', por: 'Mucho volumen, tarea acotada y fácil de verificar en una muestra: es el caso de uso de Haiku.' },
            { s: 'Redactar el resumen ejecutivo de la encuesta para el comité de dirección.', ok: 'opus', por: 'Una sola pieza, de alto impacto, donde el matiz importa: merece el modelo exigente.' },
            { s: 'Escribir y depurar el script de limpieza del cierre mensual.', ok: 'sonnet', por: 'Código del día a día: Sonnet es rápido y capaz. Si se atasca, sube a Opus.' },
            { s: 'Extraer fecha y motivo de 500 cartas de baja ya digitalizadas.', ok: 'haiku', por: 'Extracción repetitiva con un formato claro: volumen y tarea simple.' },
            { s: 'Responder dudas del equipo sobre las definiciones de KPI en el Project.', ok: 'sonnet', por: 'Conversación con criterio pero sin gran dificultad: el equilibrio de Sonnet.' },
            { s: 'Revisar a fondo el modelo de brecha salarial antes de presentarlo a una auditoría.', ok: 'fable', por: 'Pocas veces, mucha dificultad y un error muy caro: aquí se justifica el modelo más capaz.' },
          ],
        })}
      </section>

      ${construimos({
        titulo: 'Experimento: Haiku contra Sonnet en tu clasificación',
        tiempo: '25 min',
        donde: 'En people-analytics, con Claude Code. Usa el comando /model para cambiar de modelo (si tu plan ofrece varios).',
        pasos: [
          { t: 'Elige Sonnet para la sesión', copiar: '/model', espera: 'Un selector de modelos. Elige Sonnet.' },
          { t: 'Clasifica una muestra de 40 comentarios', copiar: 'Clasifica los primeros 40 comentarios no vacíos de datos/ficticios/comentarios_clima.csv en uno de estos temas: salario, carga de trabajo, teletrabajo, liderazgo, formación, carrera, otro. Lee solo esas 40 filas. Guarda el resultado en salidas/clasif_sonnet.csv con las columnas id_respuesta y tema.', espera: 'El archivo con 40 filas clasificadas.' },
          { t: 'Cambia a Haiku y repite exactamente lo mismo', detalle: 'Escribe /model, elige Haiku y pega el mismo prompt cambiando solo el nombre del archivo de salida a salidas/clasif_haiku.csv.', espera: 'Un segundo archivo con las mismas 40 filas.' },
          { t: 'Compara los dos resultados', copiar: 'Compara salidas/clasif_sonnet.csv y salidas/clasif_haiku.csv con Python: porcentaje de coincidencia y la lista de comentarios donde difieren, con el texto de cada uno.', espera: 'Un porcentaje y una lista corta de diferencias.' },
          { t: 'Juzga tú los desacuerdos y decide', detalle: 'Lee los comentarios donde difieren: ¿quién acertó? Si Haiku acierta casi siempre, es tu modelo para esta etapa. Anótalo:', copiar: 'Añade a docs/presupuesto.md una sección “Modelo por etapa” con esta decisión: clasificación de comentarios con [modelo], porque en una muestra de 40 coincidió en un [X] % con Sonnet y los desacuerdos fueron [describe].', espera: 'Una decisión de modelo apoyada en una prueba, no en una intuición.' },
        ],
      })}

      ${hazloAhora({
        minutos: 15,
        texto: 'En Claude.ai, haz la misma petición real de tu trabajo con dos modelos distintos (por ejemplo, redactar el correo con los resultados de una encuesta para los mandos intermedios). Compara: ¿la diferencia de calidad justifica la diferencia de coste o de límite de uso?',
        entregable: 'tu propia tabla “tarea → modelo”, basada en pruebas con tu trabajo real.',
      })}

      ${versionCliente('Un servicio bien diseñado usa varios modelos: el barato para el volumen y el potente para lo que lee dirección. Esa mezcla es tu margen: el cliente paga por el resultado, no por los tokens.')}

      ${piezaInsignia('El presupuesto del Copiloto ya tiene modelo por etapa, decidido con un experimento: volumen con el modelo barato que mantiene la calidad, redacción final con el potente.')}

      ${repaso([
        { p: '¿Cuál es el método para bajar de modelo sin perder calidad?', r: 'Fijar la calidad con el modelo capaz sobre una muestra, probar el barato con la misma muestra y bajar solo si mantiene la calidad.' },
        { p: '¿Por qué se mide el coste por tarea terminada y no por petición?', r: 'Porque un modelo barato que falla y obliga a repetir puede acabar costando más.' },
        { p: '¿Qué tarea de tu cierre es la candidata natural para Haiku?', r: 'La de mucho volumen, acotada y fácil de comprobar: clasificar comentarios o extraer campos.' },
      ])}

      ${fuente(`modelos y precios: referencia oficial de la API de Claude (${MODELOS_FECHA}); criterio de coste por tarea terminada y effort: guía oficial de optimización de costes. Ver docs/fuentes.md.`)}
    `;
    },
  };
})();
