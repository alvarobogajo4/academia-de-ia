// Pilar 04, "Test y proyecto del pilar" (formato v2): preguntas de aplicación + el kit del Copiloto
// Fuentes: las de cada lección del pilar (ver docs/fuentes.md)

(function () {
  const { apartado, test, construimos, plantilla, versionCliente } = window.Piezas;

  const PREGUNTAS = [
    { p: 'Copias a mano en el chat las cifras de plantilla que ves en otra aplicación. ¿Qué pieza lo resuelve?',
      o: ['Una skill con las cifras', 'Un servidor MCP que las consulte', 'Una línea en CLAUDE.md'], ok: 1,
      porque: 'Datos de un sistema que Claude no ve: esa es la señal de MCP.' },
    { p: 'Tu comando /enviar-informe manda un correo a dirección. ¿Qué línea no puede faltar?',
      o: ['disable-model-invocation: true', 'user-invocable: false', 'argument-hint'], ok: 0,
      porque: 'Lo que tiene consecuencias solo lo lanzas tú.' },
    { p: 'Las reglas finas de cálculo de KPI ocupan tres páginas. ¿Dónde van?',
      o: ['En CLAUDE.md, para que estén siempre', 'En el mensaje de cada día', 'En una skill, con el detalle en un archivo de apoyo'], ok: 2,
      porque: 'De una skill solo se paga siempre la descripción; el resto se carga al usarla.' },
    { p: 'kpi-hr se activa cuando pides un correo de felicitación. ¿Qué corriges primero?',
      o: ['La descripción: qué hace, cuándo y cuándo no', 'El cuerpo de SKILL.md', 'El modelo'], ok: 0,
      porque: 'Claude decide la activación por la descripción.' },
    { p: 'Un plugin desconocido trae un hook que ejecuta un script en cada sesión. ¿Qué haces?',
      o: ['Instalarlo: las reglas de permisos lo controlan', 'No instalarlo sin leer y entender ese script', 'Instalarlo solo en el ordenador del trabajo'], ok: 1,
      porque: 'Los hooks se ejecutan con tus permisos, fuera de las reglas que controlan a Claude.' },
    { p: 'Tu servidor MCP va a exponer consulta_sql(texto) contra el HRIS. ¿Es buena idea?',
      o: ['Sí, es lo más flexible', 'Sí, si el modelo es bueno', 'No: el servidor debe decidir qué preguntas se pueden hacer'], ok: 2,
      porque: 'Con SQL libre, Claude podría pedir cualquier fila de cualquier persona.' },
    { p: 'Marta hará el cierre en el mismo repositorio. ¿Necesitas un plugin?',
      o: ['No: el comando, la skill y .mcp.json ya viajan con git', 'Sí, siempre', 'Sí, para que Claude lo entienda'], ok: 0,
      porque: 'El plugin sirve cuando el método sale del repositorio.' },
    { p: 'Tu servidor solo devuelve agregados, pero Claude también puede leer datos/crudos/. ¿Está protegido?',
      o: ['Sí, porque usa el servidor', 'No: hay que cerrar el otro camino con permisos', 'Sí, si se lo pides en CLAUDE.md'], ok: 1,
      porque: 'El servidor solo es una barrera si es el único camino (pilar 06).' },
  ];

  const KIT = `# Kit del Copiloto (pilar 04)

| Pieza | Archivo | Prueba superada | Fecha |
|---|---|---|---|
| Mapa de arquitectura | docs/arquitectura.md | Cada pieza justificada; [N] cosas descartadas | [ ] |
| Comando /cierre-mensual | .claude/skills/cierre-mensual/ | Se detiene si una cifra no cuadra | [ ] |
| Skill kpi-hr | .claude/skills/kpi-hr/ | [6] de 6 activaciones correctas; cifra estable x3 | [ ] |
| Servidor MCP hr-kpi | src/mcp_kpi.py + .mcp.json | Tests: ninguna persona, ningún grupo < 5 | [ ] |
| Plugin copiloto-hr | repositorio people-analytics-herramientas | validate OK; instalado desde el marketplace | [ ] |
| Auditorías | docs/auditorias/ | [N] piezas de terceros revisadas | [ ] |

## Prueba de extremo a extremo
Sesión nueva → /cierre-mensual 2026-10 → [resultado, tiempo, avisos]

## Lo que haría Marta sin mí
1. git pull
2. Aprobar el servidor hr-kpi la primera vez
3. /cierre-mensual AAAA-MM
4. Revisar el resumen y el borrador antes de enviar nada`;

  window.LECCIONES['conexiones/test'] = {
    html: () => `
      <section class="space-y-4">
        ${apartado('Test: decisiones de conexión')}
        <p class="max-w-[62ch] leading-relaxed text-tenue">Ocho situaciones del Copiloto. Acierta todas para completar el pilar.</p>
        ${test.html()}
      </section>

      ${construimos({
        titulo: 'Proyecto del pilar: el kit del Copiloto, de extremo a extremo',
        tiempo: '40 min',
        donde: 'En people-analytics, con Claude Code.',
        pasos: [
          { t: 'Cierre completo en una sesión nueva', copiar: '/cierre-mensual 2026-10', detalle: 'Antes, comprueba con /mcp que hr-kpi está conectado. Después, lanza el cierre:', espera: 'El comando ejecuta el pipeline, kpi-hr aplica las reglas, las cifras se consultan por hr-kpi y el borrador queda en salidas/. Ningún nombre de persona en la conversación.' },
          { t: 'Busca personas en lo que vio Claude', copiar: 'Revisa esta conversación entera: ¿aparece algún id_empleado, nombre, salario o grupo de menos de 5 personas? Si aparece, dime en qué paso y por qué camino llegó.', espera: '“No aparece ninguno.” Si aparece, ese camino se cierra en el pilar 06: anótalo.' },
          { t: 'La prueba de Marta', detalle: 'Clona el repositorio en otra carpeta (o pide a un compañero que lo haga) y sigue solo los pasos de “Lo que haría Marta sin mí”.', espera: 'El cierre sale sin que tengas que explicar nada. Lo que haya hecho falta explicar va al README.' },
          { t: 'Documenta el kit', copiar: 'Crea docs/kit-copiloto.md con la plantilla que te pego, rellenando cada prueba con su resultado real, y haz un commit: "Kit del Copiloto completo (pilar 04)".', espera: 'Un documento que prueba que el kit funciona, pieza por pieza.' },
        ],
      })}

      ${plantilla('Plantilla: docs/kit-copiloto.md', KIT)}

      ${versionCliente('Con el kit tienes lo que se puede vender: un cierre mensual que se ejecuta con un comando, con reglas de KPI escritas, sin que la IA vea a ningún empleado, y que se instala en otro equipo con una línea. Es la base del “cierre de RR. HH. como servicio”.')}
    `,
    init(raiz, ctx) {
      test.init(raiz, PREGUNTAS, (zona) => {
        window.Curso.completar(ctx.clave);
        zona.innerHTML = `
          <div class="mt-4 rounded-lg border border-ok/40 bg-ok/5 p-5">
            <p class="font-display text-xl font-semibold text-ok">Pilar 04 completado</p>
            <p class="mt-1 text-tinta/90">El Copiloto ya no depende de ti: es un kit con comando, skill, servidor MCP y plugin. Siguiente pieza: <a href="#orquestacion" class="text-senal underline underline-offset-4">Orquestación</a>, el equipo de agentes que se reparte el cierre.</p>
          </div>`;
      });
    },
  };
})();
