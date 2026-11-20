// Pilar 05, "Test y proyecto del pilar": casos de agentes, subagentes, cómo decidir, skills, patrones y worktrees.
// El proyecto: el equipo de agentes del Copiloto, diseñado, medido y documentado.

(function () {
  const { apartado, test, construimos, plantilla, versionCliente, caja } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Tu jefa dice “que el cierre lo hagan agentes”. Los pasos son siempre los mismos cada mes. ¿Qué propones?',
      o: ['Un orquestador que decida los pasos cada mes', 'Una cadena fija (código para cargar, limpiar y calcular) con un redactor y un revisor', 'Un agente por KPI, en paralelo'],
      ok: 1,
      porque: 'Si los pasos se conocen, es un flujo, no un agente: más barato, predecible y comprobable. La IA, solo donde aporta: redactar y revisar.',
    },
    {
      p: 'Delegas en un subagente: “revisa lo que hablamos antes en el informe”. ¿Qué pasa?',
      o: ['Lo hace bien: comparte tu conversación', 'No sabe a qué te refieres: empieza sin tu conversación, así que el encargo tiene que ser autosuficiente', 'Pide permiso para leer la conversación'],
      ok: 1,
      porque: 'Un subagente recibe su papel, el encargo escrito y las reglas del proyecto. “Lo que hablamos” no existe para él.',
    },
    {
      p: 'Necesitas que Claude consulte los datos de plantilla de un sistema de la empresa. ¿Subagente, skill o MCP?',
      o: ['MCP: es acceso a datos o acciones de un sistema externo', 'Skill: es conocimiento', 'Subagente: es trabajo pesado'],
      ok: 0,
      porque: 'MCP son las manos (conectar con sistemas); la skill, el manual (un método); el subagente, el becario con su propia mesa (trabajo aislado que devuelve un resumen).',
    },
    {
      p: 'El agente clasificador usa la skill “temas-clima” en todas sus tareas. ¿Cómo se la das?',
      o: ['No se la das: la hereda de tu conversación', 'Bajo demanda: ya la encontrará', 'Precargada en su campo skills:, porque la usa siempre'],
      ok: 2,
      porque: 'Se precarga lo que el agente usa siempre (coste fijo de contexto en cada uso); lo ocasional, bajo demanda. Los subagentes no heredan las skills de tu conversación.',
    },
    {
      p: '3.000 comentarios de la encuesta, en 12 departamentos. ¿Qué haces antes de lanzar 12 agentes?',
      o: ['Medir el clasificador con 50 casos de referencia y fijar un umbral', 'Nada: si falla, se repite', 'Lanzar 30 agentes para ir más rápido'],
      ok: 0,
      porque: 'Un fallo se multiplica igual que el trabajo. Una cifra de acierto (“47 de 50”) decide si se lanza.',
    },
    {
      p: 'Tras clasificar, ¿quién cuenta cuántos comentarios hay por tema y departamento?',
      o: ['El orquestador, leyendo los resúmenes', 'Cada agente, en su resumen', 'El código, a partir de las salidas JSON'],
      ok: 2,
      porque: 'Contar es código: exacto, gratis y verificable. Por eso cada agente devuelve un formato cerrado y no texto libre.',
    },
    {
      p: 'Montas un revisor de cifras. ¿Qué configuración es la buena?',
      o: ['El mismo redactor, que se revisa al final', 'Un agente distinto, con criterios escritos y sin permiso de escritura', 'Un agente con todas las herramientas, para que corrija lo que encuentre'],
      ok: 1,
      porque: 'Quien escribió el error tiende a no verlo; sin criterios lo aprueba todo; y si puede editar, “arregla” y esconde el fallo.',
    },
    {
      p: 'Selección quiere que la IA criba 400 CV. ¿Qué no puede faltar en el diseño?',
      o: ['Un modelo más potente', 'Más agentes en paralelo', 'Una persona que decide sobre cada candidato, y datos protegidos fuera antes de que lo vea la IA'],
      ok: 2,
      porque: 'Los sistemas de IA para seleccionar personas son de alto riesgo según el Reglamento europeo de IA. La IA ordena y justifica; decide una persona.',
    },
    {
      p: 'Quieres probar otra definición de rotación sin romper el cierre que se entrega el viernes. ¿Cómo?',
      o: ['Cambiarla en la carpeta principal y deshacerla si no gusta', 'Un worktree aparte, comparar antes | después con los mismos datos y decidir', 'Copiar la carpeta del proyecto con los datos'],
      ok: 1,
      porque: 'Lo estable no se toca mientras pruebas. Copiar la carpeta duplica historial y datos.',
    },
    {
      p: 'En el worktree nuevo, el proceso no encuentra los datos. ¿Qué haces?',
      o: ['.worktreeinclude con .env, para que lea RUTA_DATOS', 'Copiar la exportación dentro del worktree', 'Quitar .env del .gitignore'],
      ok: 0,
      porque: 'Lo ignorado no viaja; .worktreeinclude copia la configuración. Los datos nunca se copian, y .env nunca entra en git.',
    },
  ];

  const ESPEC_AGENTE = `---
name: [nombre-en-minusculas]
description: [Qué hace y CUÁNDO usarlo, en una o dos frases.]
tools: [solo las que necesita: Read, Grep, Glob…]
model: [sonnet / haiku / opus / inherit]
skills:
  - [solo las que usa en TODAS sus tareas]
---

Eres [papel] del equipo de People Analytics.

Objetivo: [qué consigue y cuándo ha terminado].
Recibes: [qué entra y desde dónde].
Devuelves: [formato cerrado] en [ruta].
Nunca: [lo que no puede hacer: datos personales, enviar, editar…].
Si algo no encaja: [márcalo como "no consta" / para y avisa].`;

  window.LECCIONES['orquestacion/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: casos, no definiciones')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Diez situaciones del pilar: qué patrón, qué herramienta y cómo se lo encargas. Acierta todas para completar el pilar; cada respuesta explica el porqué.</p>
        ${test.html()}
      </section>

      ${caja('Antes del proyecto: diseña tú, sin mirar', `
        <p>Toma un proceso de tu trabajo que alguien quiera “automatizar con agentes”. En diez minutos y sin mirar la <a href="#recamara" class="text-senal underline underline-offset-4">Recámara</a>, escribe: el patrón y por qué descartas los demás, qué parte es código, qué agentes habría y qué devuelve cada uno, quién revisa y qué decide una persona.</p>
        <p>Después compáralo con el prompt “Proponer la arquitectura de un trabajo con IA”. Lo que te falte es lo que más vas a aprender.</p>
      `)}

      ${construimos({
        titulo: 'Proyecto del pilar: el equipo de agentes del Copiloto',
        tiempo: '45 min',
        donde: 'En people-analytics, con Claude Code y datos ficticios. Parte de lo que montaste en las lecciones de Patrones y Worktrees.',
        pasos: [
          { t: 'El diseño, por escrito', copiar: 'Con lo que ya existe en el proyecto, rellena docs/arquitectura-agentes.md: patrón del cierre y del análisis de comentarios, qué es código y qué IA, cada agente con sus herramientas, modelo y skills, el revisor y lo que decido yo. No crees agentes nuevos todavía.', espera: 'Una tabla donde cargar, limpiar, calcular y contar son código, y la IA redacta, clasifica y revisa.' },
          { t: 'Cada agente con su especificación', detalle: 'Usa la plantilla de abajo para cada agente que falte (por ejemplo, el clasificador de comentarios).', copiar: 'Crea en .claude/agents/ los agentes que faltan según docs/arquitectura-agentes.md, con la plantilla que te pego. Herramientas mínimas: el que solo lee, solo lectura. Enséñamelos antes de guardarlos.', espera: 'Un archivo por agente, cada uno con su “Nunca:” y su formato de entrega.' },
          { t: 'Mide el agente que clasifica', copiar: 'Mide el clasificador de comentarios con datos/referencia/clima_50.csv: acierto, fallos por tipo y propuesta de mejora. El umbral para usarlo es 45 de 50.', espera: 'Una cifra de acierto. Si no llega, ajusta la skill y vuelve a medir.' },
          { t: 'Ejecución completa, en un worktree', copiar: 'En un worktree llamado prueba-equipo, ejecuta el proceso completo con los datos ficticios: cierre, análisis de comentarios, redactor y revisor. Dame el coste aproximado, el tiempo y la tabla del revisor.', espera: 'Informe y tabla del revisor en salidas/ del worktree; nada enviado.' },
          { t: 'Siembra un fallo y comprueba que se para', copiar: 'En el worktree, cambia una cifra del informe y añade un grupo de 3 personas. Vuelve a pasar el revisor.', espera: 'El revisor encuentra los dos fallos. Si no, sus criterios no son suficientes.' },
          { t: 'Integra y documenta', copiar: 'Si todo ha funcionado, integra la rama del worktree en main, elimina el worktree y haz commit: "Equipo de agentes del Copiloto (pilar 05)". Añade a docs/arquitectura-agentes.md el acierto medido, el coste por ejecución y la fecha.', espera: 'El diseño, los agentes y sus medidas en el repositorio: lo que enseñarías a IT o a un cliente.' },
        ],
      })}

      ${plantilla('Plantilla: especificación de un agente (.claude/agents/&lt;nombre&gt;.md)', ESPEC_AGENTE, 'El cuerpo es todo lo que sabe el agente: si un compañero nuevo no entendería la tarea con este texto, el agente tampoco.')}

      ${versionCliente('El documento de arquitectura con el acierto medido y el coste por ejecución es tu entrega de diseño: el cliente aprueba qué hace cada pieza, cómo se comprueba y qué decide siempre una persona antes de pagar por construirlo.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 05 completado</p>
            <p class="mt-1 text-tinta/90">Sabes elegir el patrón más simple que funciona, medirlo antes de multiplicarlo y poner a una persona en lo irreversible. Siguiente pieza del Copiloto: <a href="#infraestructura" class="text-senal underline underline-offset-4">Infraestructura</a>, memoria, permisos y barreras para dejarlo listo para otros.</p>
          </div>`;
      });
    },
  };
})();
