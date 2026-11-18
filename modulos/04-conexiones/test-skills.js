// Pilar 04, "Evaluación del bloque de skills"
// Preguntas de situación (no de memoria) que mezclan crear, buscar, auditar, acotar y probar.
// Fuentes: las de las lecciones del bloque (ver docs/fuentes.md)

(function () {
  const { apartado, caja, test } = window.Piezas;

  const PREGUNTAS = [
    {
      p: 'Un cliente quiere que Claude aplique siempre su manual de valoración de 40 páginas, pero solo cuando se analicen empresas. ¿Qué construyes?',
      o: ['Pegar el manual en CLAUDE.md', 'Una skill: pasos en SKILL.md y el manual completo en un archivo aparte', 'Un comando /valorar que el cliente lanza a mano'],
      ok: 1,
      porque: 'Conocimiento extenso que se aplica solo en un tipo de tarea: skill con carga por capas. En CLAUDE.md gastaría contexto en todas las sesiones.',
    },
    {
      p: 'Encuentras un plugin muy popular en un repositorio de GitHub de un desconocido. Su ficha dice “Hooks (1)”. ¿Qué haces antes de instalarlo?',
      o: ['Nada: si es popular, es seguro', 'Abrir hooks/hooks.json y leer qué comando ejecuta', 'Instalarlo con ámbito de usuario y ver qué pasa'],
      ok: 1,
      porque: 'La ficha dice que el hook existe, no qué hace. Los hooks se ejecutan fuera del sandbox con tus permisos: hay que leerlos siempre.',
    },
    {
      p: 'Al revisar tus plugins, ves que dos traen una skill “sector-overview” con la misma descripción. ¿Cuál es la mejor solución?',
      o: ['Dejarlo así: Claude elegirá bien', 'Desactivar uno de los dos plugins si no necesitas ambos', 'Instalar un tercero que lo resuelva'],
      ok: 1,
      porque: 'Dos candidatas idénticas hacen que Claude elija sin criterio y te cobran dos veces el coste fijo. Lo más limpio es quedarte con una.',
    },
    {
      p: '¿Cuál es la mejor descripción para una skill?',
      o: [
        '“Te ayudo con informes y documentos.”',
        '“Genera el informe trimestral de rotación de plantilla con la plantilla corporativa. Úsala cuando se pida el informe de RR. HH. o de bajas del trimestre.”',
        '“Skill de RR. HH.”',
      ],
      ok: 1,
      porque: 'Tercera persona, qué hace y cuándo usarla, con las palabras que usaría quien lo pide. Las otras son vagas o hablan en primera persona.',
    },
    {
      p: 'Tu skill calcula la tasa de rotación y cada ejecución da un número ligeramente distinto. ¿Qué cambias?',
      o: ['Escribir en mayúsculas “CALCULA CON CUIDADO”', 'Mover el cálculo a un script dentro de la skill', 'Cambiar a un modelo más caro'],
      ok: 1,
      porque: 'Un cálculo que debe ser exacto pide libertad baja: un script da siempre el mismo resultado y solo ocupa contexto su salida.',
    },
    {
      p: 'Tus pruebas dicen: la skill se activa en las 5 peticiones que debía… y también en 2 de las 3 que no debía. ¿Dónde está el fallo?',
      o: ['En los pasos de SKILL.md', 'En la descripción: es demasiado amplia', 'En el modelo'],
      ok: 1,
      porque: 'Claude decide si abre una skill leyendo solo su nombre y su descripción. Si se activa de más, hay que acotar la descripción.',
    },
    {
      p: 'Una skill de la comunidad valora empresas de EE. UU. con 10-K y dólares. Tú trabajas con cotizadas españolas. ¿Qué decides?',
      o: ['Instalarla tal cual', 'Adaptarla: copiarla con otro nombre y cambiar fuentes, normas y moneda', 'Descartarla porque es de la comunidad'],
      ok: 1,
      porque: 'El método es bueno pero no encaja con tu país. Se adapta (revisando su licencia) y se desactiva la original para que no compitan.',
    },
    {
      p: 'Vas a añadir una skill a un proyecto de un cliente con datos de nóminas. ¿Con qué ámbito la instalas la primera vez?',
      o: ['Usuario, para tenerla en todos tus proyectos', 'Proyecto, para que la tenga todo el equipo ya', 'Local, en un proyecto de prueba y con datos ficticios'],
      ok: 2,
      porque: 'Lo nuevo se prueba primero aislado: solo tú, en un proyecto de prueba y nunca con datos reales de clientes.',
    },
  ];

  window.LECCIONES['conexiones/test-skills'] = {
    html: () => `
      <section class="space-y-5">
        ${apartado('Evaluación final del bloque')}
        <p class="max-w-[62ch] leading-relaxed text-tinta/90">Ocho situaciones reales de trabajo. No se trata de recordar nombres de campos, sino de decidir como lo haría un arquitecto. Acierta todas para completar el bloque. Cada respuesta explica el porqué.</p>
        ${caja('Lo que se evalúa', `
          <ul class="grid gap-x-8 gap-y-1 sm:grid-cols-2">
            <li>Elegir entre skill, CLAUDE.md o comando</li>
            <li>Auditar antes de instalar</li>
            <li>Resolver solapes entre skills</li>
            <li>Escribir descripciones que funcionan</li>
            <li>Decidir los grados de libertad</li>
            <li>Leer resultados de pruebas</li>
            <li>Instalar, adaptar o escribir</li>
            <li>Elegir el ámbito con seguridad</li>
          </ul>
        `)}
        ${test.html()}
      </section>`,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Bloque de skills superado</p>
            <p class="mt-1 leading-relaxed text-tenue">Ya sabes crear, encontrar, auditar, acotar y probar skills. La última pieza es decidir cuáles lleva cada agente y cuándo se cargan: <a href="#orquestacion/skills-agentes" class="text-senal underline underline-offset-4">Equipar a tus agentes con skills</a>.</p>
          </div>`;
      });
    },
  };
})();
