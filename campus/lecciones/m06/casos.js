// Casos por familia de puesto del módulo 06 (js/casos.js). Datos ficticios; sin nombres reales de personas, empresas ni sistemas.
// La familia A (Personas y RR. HH.) es el caso base de cada lección. Cada caso: «pendiente de revisión por una persona del ámbito».
// Sin afirmaciones legales nuevas: las comprobaciones delicadas se apoyan en políticas internas de «tu empresa».
window.CASOS = window.CASOS || {};
(function () {
  const c = (f, o) => ({ familia: f, revision: 'pendiente', ...o });

  // 06-01 · Flujo fijo o agente: tema v8 desde el 2026-12-08, ya mezcla cuatro sectores; sin casos por familia.
  // 06-02 · Patrones de orquestación: desde el piloto v8 (2026-12-08) la lección ya mezcla cuatro sectores; sin casos por familia.

  // 06-08 · Permisos: una semana diciendo «sí, no volver a preguntar» en un proyecto que se va a compartir
  const permisos = (f, d) => c(f, {
    apertura: { encargo: [
      `Llevas una semana con el proyecto ${d.proyecto} en Claude Code, en tu portátil de empresa con <strong>Windows</strong>. Cada vez que Claude preguntaba, pulsabas «Sí, no volver a preguntar». Hoy abres .claude/settings.local.json y tiene <strong>40 reglas</strong> que no recuerdas haber aprobado.`,
      'La semana que viene se unen dos compañeros al proyecto. Necesitas una política de permisos que compartir, y alguien de TI te ha dicho que «actives el sandbox y listo».',
    ] },
    entregable: { enunciado: `Para un proyecto de Claude Code con ${d.datos} que vayas a compartir con más personas, escribe la política de permisos y explica qué protege cada capa en tu equipo (Windows, macOS o WSL2).` },
  });

  Object.assign(window.CASOS, {

    'B:06-08': permisos('B', { proyecto: 'de <strong>rentabilidad por producto</strong>', datos: 'datos financieros' }),
    'C:06-08': permisos('C', { proyecto: 'de <strong>segmentación de clientes</strong>', datos: 'datos de clientes' }),
    'D:06-08': permisos('D', { proyecto: 'de <strong>automatización de compras</strong>', datos: 'acceso a sistemas de la empresa' }),
    'E:06-08': permisos('E', { proyecto: 'del <strong>diagnóstico de un cliente</strong>', datos: 'datos de un cliente' }),
    'F:06-08': permisos('F', { proyecto: 'del <strong>informe anual de formación</strong>', datos: 'datos de participantes' }),
  });
})();
