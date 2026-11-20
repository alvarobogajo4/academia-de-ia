// Vocabulario de arquitecto: las expresiones que aparecen resaltadas en la Recámara de prompts.
// Solo datos. En el texto de un prompt se marcan como [[frase|id]] (ver window.Piezas.recamara).
// t: el término · significa: qué quiere decir · ejemplo: cómo suena en una frase a Claude Code.

const GLOSARIO = [
  { id: 'proponer', t: 'Propón antes de crear', significa: 'Pedir el diseño (un árbol, un plan, una tabla) y revisarlo antes de que Claude toque nada. Cambiar un plan es gratis; deshacer archivos creados, no.', ejemplo: 'Propón la estructura como un árbol. No crees nada todavía.' },
  { id: 'restriccion', t: 'Restricción no negociable', significa: 'Una regla que el diseño tiene que respetar sí o sí. Dicha al principio, Claude diseña a partir de ella en lugar de añadirla al final.', ejemplo: 'Restricciones no negociables: los originales no se modifican y nada con datos personales entra en el repositorio.' },
  { id: 'regenerable', t: 'Regenerable', significa: 'Que se puede volver a producir con un comando a partir de los originales. Si es regenerable, perderlo no es grave y no hace falta guardarlo.', ejemplo: 'Todo resultado debe ser regenerable con un comando desde datos/crudos/.' },
  { id: 'fuente', t: 'Fuente de verdad', significa: 'El único sitio del que sale un dato o una regla. Todo lo demás se deriva de ahí; si hay dos fuentes, tarde o temprano dirán cosas distintas.', ejemplo: 'Las definiciones de KPI tienen una única fuente de verdad: CLAUDE.md.' },
  { id: 'inventario', t: 'Inventario antes de actuar', significa: 'Listar y clasificar lo que hay antes de mover, borrar o cambiar nada. Decides sobre una lista, no sobre hechos consumados.', ejemplo: 'Antes de mover nada, haz un inventario: cada archivo, a dónde iría y por qué.' },
  { id: 'reversible', t: 'Cambio reversible', significa: 'Un cambio que se puede deshacer: en una rama, con git mv, sin borrar. Lo contrario de un cambio destructivo.', ejemplo: 'Hazlo de forma reversible: rama nueva, git mv y nada de borrar.' },
  { id: 'aceptacion', t: 'Criterio de aceptación', significa: 'Cómo sabrás que el trabajo está bien, decidido antes de empezar. Convierte “parece que funciona” en una comprobación.', ejemplo: 'Criterio de aceptación: el cierre da las mismas cifras antes y después.' },
  { id: 'paridad', t: 'Prueba de paridad', significa: 'Demostrar que, tras un cambio que no debería alterar el resultado (reorganizar, pasar un notebook a script), el resultado es idéntico.', ejemplo: 'Haz una prueba de paridad: notebook y script con los mismos datos ficticios, misma cifra.' },
  { id: 'minimizacion', t: 'Minimización de datos', significa: 'Usar, guardar y enseñar solo los datos imprescindibles para la tarea. Lo que no está, no se puede filtrar.', ejemplo: 'Aplica minimización de datos: si no es imprescindible en el repositorio, fuera.' },
  { id: 'apuntar', t: 'Apuntar, no copiar', significa: 'El proyecto lee los datos desde donde viven (una ruta en .env) en lugar de guardar una copia. Una sola copia, con los permisos de la empresa.', ejemplo: 'Los datos viven en SharePoint: apunta a ellos con RUTA_DATOS, no los copies.' },
];
