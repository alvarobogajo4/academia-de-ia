// Hábitos base del máster (2026-11-30, piloto en el módulo 02). SOLO DATOS y público: el nombre y la regla de cada hábito,
// sin contenido de lecciones. Cada hábito nace en una sesión (origen 'LID:sid') y vuelve en las lecciones siguientes
// con el campo `recuerda: { h, p, r }` de una sesión (lo pinta js/habitos.js; es la única fuente de «Viene de / Vuelve en»).
// Los id no se cambian (las tarjetas 'u:LID:sid' y el progreso dependen de ellos); los nuevos, al final.
window.HABITOS = [
  { id: 'donde', nombre: 'Elige dónde va', origen: '01-00:s1',
    regla: 'Una respuesta o un texto, al chat; archivos creados o cambiados, a un agente; algo que se repite solo, a un sistema.' },
  { id: 'fuente', nombre: 'Dale la fuente, no la describas', origen: '01-01:s2',
    regla: 'Lo de tu empresa solo lo sabe si se lo das: adjunta el archivo o pega el texto real. Lo que no le das, lo supone.' },
  { id: 'justo', nombre: 'El contexto justo', origen: '01-03:s2',
    regla: 'El conjunto más pequeño que consigue el resultado: lo que sobra resta precisión. Una tarea por conversación.' },
  { id: 'verificar', nombre: 'Verifica según el riesgo', origen: '01-05:s3',
    regla: 'Permite el «no lo sé» y pide citas. Lo crítico, a fondo y contra la fuente; las cifras, con código y cuadradas; el resto, por encima.' },
  { id: 'terminado', nombre: 'Delega con criterio de terminado', origen: '01-00:s3',
    regla: 'Cuanto menos estés en el bucle, más lleva el encargo: terminado cuando, qué no tocar, plan antes de actuar e informe final.' },
  { id: 'piezas', nombre: 'Las cinco piezas, sobre todo el para qué', origen: '02-01:s2',
    regla: 'Contexto, tarea, formato, material y límites. Del contexto, lo que más rinde es para qué se usará y quién lo lee.' },
  { id: 'corregir', nombre: 'Diagnostica antes de corregir', origen: '02-05:s2',
    regla: 'Un mal resultado suele ser información que faltaba. Cambia [qué] en [dónde]; mantén [lo que estaba bien]; porque [motivo].' },
  { id: 'ejemplos', nombre: 'Enseña con ejemplos', origen: '02-03:s1',
    regla: 'Instrucción para el qué, ejemplos para el cómo: de tres a cinco, variados, diciendo qué imitar.' },
  { id: 'formato', nombre: 'El destino elige el formato', origen: '02-04:s1',
    regla: 'Si lo lee una persona, que se entienda; si lo lee una máquina, siempre la misma forma, con una regla para lo que falta.' },
  { id: 'datos', nombre: 'Solo los datos necesarios; decide una persona', origen: '02-07:s1',
    regla: 'La pregunta decide los datos: quitar, seudonimizar y agregar, con herramientas aprobadas. Sobre personas concretas, decide una persona.' },
];
