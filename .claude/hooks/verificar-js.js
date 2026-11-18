// Hook PostToolUse: comprueba la sintaxis de cada archivo JavaScript que Claude edita o crea.
// Lo ejecuta Claude Code automáticamente (ver .claude/settings.json). No hace falta lanzarlo a mano.
//
// Cómo funciona:
//   1. Claude Code le pasa por la entrada estándar un JSON con el archivo tocado (tool_input.file_path).
//   2. Si no es un .js, termina sin hacer nada.
//   3. Si es un .js, ejecuta `node --check` sobre él.
//   4. Si hay un error, lo escribe en stderr y sale con código 2: así Claude ve el error y lo corrige.
//      (Con código 0 no dice nada; con otros códigos solo avisaría al usuario, no a Claude.)

const { execFileSync } = require('child_process');

let entrada = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (trozo) => (entrada += trozo));
process.stdin.on('end', () => {
  let archivo;
  try {
    archivo = JSON.parse(entrada)?.tool_input?.file_path;
  } catch {
    process.exit(0); // Entrada inesperada: no bloqueamos el trabajo por un fallo del propio hook.
  }
  if (!archivo || !archivo.toLowerCase().endsWith('.js')) process.exit(0);

  try {
    execFileSync(process.execPath, ['--check', archivo], { stdio: 'pipe' });
    process.exit(0); // Sintaxis correcta: silencio.
  } catch (e) {
    // Solo lo útil (dónde y qué): fuera trazas internas de Node, para no gastar contexto de Claude.
    const detalle = (e.stderr ? e.stderr.toString() : String(e))
      .split('\n')
      .filter((l) => l.trim() && !/^\s+at /.test(l) && !/^Node\.js v/.test(l))
      .join('\n');
    process.stderr.write(
      `Hook verificar-js: el archivo tiene un error de sintaxis y la web dejaría de funcionar.\n` +
      `Archivo: ${archivo}\n${detalle}\n` +
      `Corrígelo antes de seguir.\n`
    );
    process.exit(2);
  }
});
