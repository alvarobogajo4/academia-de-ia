// Tema de PRUEBA del motor v11 (formato 11). No es contenido del máster: no está en el temario ni se publica.
// Solo lo carga herramientas/probar-temas.js (opción --motor) para comprobar que cada pantalla nueva funciona:
// movimientos (mirar, dentro, hazlo, empresa), taller, caso real y prompt con niveles (escalera), además de idea, vídeo y preguntas.
// Si cambias el motor (campus/js/leccion-v10.js), ejecuta: node herramientas/probar-temas.js --motor
// Es mínimo a propósito: validar-tema.js da 3 avisos (sin fuentes, test corto y un paso sin capas para probar ese caso).
window.LECCIONES_V5['99-01'] = {
  id: '99-01', modulo: '99', orden: 1, formato: 11, etiqueta: '7.0',
  titulo: 'Tema de prueba del motor v11',
  subtitulo: 'Comprueba las pantallas del formato 11 de principio a fin',
  minutos: 20,
  portada: {
    podras: ['Recorrer los cinco movimientos de un tema v11.', 'Usar un taller con capas y una escalera de prompts.'],
    porque: 'Si el motor falla aquí, fallará en todos los temas v11.',
    requisitos: ['Nada: es una prueba automática.'],
  },
  lecciones: [
    { id: 'mirar', mov: 'mirar', titulo: 'Míralo hecho', minutos: 3, pantallas: [
      { tipo: 'video', youtube: 'P-8mWMur0GI', titulo: 'Vídeo de ejemplo', canal: 'Canal de ejemplo', idioma: 'en', oficial: false, porque: 'Comprueba que el reproductor se pinta en un tema v11.' },
    ] },
    { id: 'dentro', mov: 'dentro', titulo: 'Por dentro', minutos: 3, pantallas: [
      { tipo: 'idea', titulo: 'Una idea', texto: ['Texto de prueba con un término nuevo: el <b>contexto</b> (context).'] },
      { tipo: 'pregunta', pieza: { tipo: 'elegir', p: '¿Esta pregunta bloquea el botón hasta responder?', o: [['Sí', true, 'Correcto: hay que responder para seguir.'], ['No', false, 'Sí lo bloquea.']] } },
    ] },
    { id: 'hazlo', mov: 'hazlo', titulo: 'Hazlo tú', minutos: 8, pantallas: [
      { tipo: 'taller', titulo: 'Taller de prueba', intro: 'Marca cada paso y abre sus capas.',
        pasos: [
          { hacer: 'Crea una carpeta vacía', detalle: 'Llámala <code>prueba</code>.', que: 'Qué está pasando, capa 1.', experto: 'Nivel experto, capa 1.' },
          { hacer: 'Abre la terminal', que: 'Solo capa de entender.' },
          { hacer: 'Paso sin capas' },
        ],
        problemas: [['Algo falla', 'Haz esto otro.']],
        rubrica: [['Criterio', 'Insuficiente', 'Competente', 'Experto']] },
      { tipo: 'prompt', titulo: 'Escalera de prueba', donde: 'agente', situacion: 'Una situación de prueba.',
        resultados: { b: ['Principiante', 'Resultado genérico.'], p: ['Profesional', 'Resultado correcto.'], e: ['Experto', 'Resultado defendible.'] },
        piezas: [
          ['Hazme algo bonito.', 'Le falta todo.', '', 'b'],
          ['Objetivo y público.', 'Decide el tono.', 'Sale genérico.'],
          ['Contenido.', 'Si no lo das, lo inventa.'],
          ['Verificación.', 'Obliga a comprobar.'],
          ['Límites.', 'Lo que no prohíbes puede pasar.', '', 'e'],
        ] },
    ] },
    { id: 'empresa', mov: 'empresa', titulo: 'Llévalo a tu empresa', minutos: 3, pantallas: [
      { tipo: 'caso', titulo: 'Caso real de prueba', clase: 'web', fuente: { nombre: 'MDN HTTP Observatory', url: 'https://developer.mozilla.org/en-US/observatory', oficial: true },
        contexto: 'Contexto del caso.', mira: ['Qué mirar 1.', 'Qué mirar 2.'], aprende: ['Qué te llevas.'], pruebalo: 'Pruébalo con una web.' },
    ] },
  ],
  test: [
    { tipo: 'elegir', p: 'Pregunta 1 del test', o: [['Correcta', true, 'Bien.'], ['Incorrecta', false, 'No.']] },
    { tipo: 'elegir', p: 'Pregunta 2 del test', o: [['Incorrecta', false, 'No.'], ['Correcta', true, 'Bien.']] },
  ],
  profundizar: [{ titulo: 'Recurso de prueba', url: 'https://developer.mozilla.org/', oficial: true, busca: 'Nada: es una prueba.' }],
  glosario: [['Contexto (context)', 'La memoria de trabajo de la conversación.']],
  repaso: [['¿Qué es el contexto?', 'La memoria de trabajo.']],
};
