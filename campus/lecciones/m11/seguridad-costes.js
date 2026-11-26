// Lección 11.6 · Seguridad y costes de una app, en una página (formato v5: solo datos)
// Integra 07.3, 11.2, 09.4, 09.5, 11.2 y 11.3. Fuentes: Supabase API keys, Stripe security guide, OWASP (verificadas el 2026-11-26).
window.LECCIONES_V5['11-06'] = {
  id: '11-06', modulo: '11', orden: 6,
  titulo: 'Seguridad y costes de una app',
  subtitulo: 'La lista que revisas antes de dar por buena cualquier app, propia o de un proveedor',
  minutos: 20, minPractica: 25, dominios: ['D5'],
  aprender: [
    ['Revisar la seguridad sin programar', 'Diez comprobaciones que cualquier persona puede pedir.'],
    ['Entender de qué se compone el coste', 'Alojamiento, base de datos, IA, pagos y personas.'],
    ['Hacer las preguntas al proveedor', 'Las mismas que haría TI o un comprador experto.'],
  ],
  idea: {
    texto: [
      'Ya conoces las piezas (11.1), los usuarios (11.2), los pagos (11.3) y la IA (11.5). Esta lección las junta en una <strong>lista de revisión</strong>: lo que pides ver antes de aceptar una app. No necesitas entender el código, solo exigir la evidencia de cada punto.',
      'El coste también tiene piezas: <strong>alojamiento</strong> (a menudo gratis al principio), <strong>base de datos</strong> (planes por uso), <strong>IA</strong> (por token, si está dentro), <strong>pagos</strong> (comisión por cobro) y, el que más pesa, <strong>personas</strong>: mantener, revisar y actualizar.',
    ],
    visual: { tipo: 'tabla', titulo: 'Lista de seguridad (pide evidencia de cada punto)', ancho: 680, cab: ['#', 'Comprobación', 'Evidencia'], filas: [
      ['1', 'HTTPS en todas las páginas', 'Candado en el navegador'],
      ['2', 'Ninguna clave secreta en la web', 'Búsqueda en el código publicado'],
      ['3', 'Reglas por usuario en todas las tablas', 'Prueba con otro usuario y sin sesión'],
      ['4', 'Registro controlado (invitación o cuenta de empresa)', 'Intento de registro libre'],
      ['5', 'Datos personales mínimos', 'Lista de campos guardados'],
      ['6', 'Texto ajeno escapado', 'Prueba con texto «raro»'],
      ['7', 'Pagos con página alojada y aviso firmado', 'Pago de prueba correcto y rechazado'],
      ['8', 'Cabeceras de seguridad', 'Revisión de cabeceras'],
      ['9', 'Copias de seguridad', 'Fecha de la última y prueba de restauración'],
      ['10', 'Responsable y registro de errores', 'Nombre y dónde se ven los errores'],
    ] },
  },
  pasos: [
    ['Pasa la lista de seguridad', 'Pide la evidencia de cada punto.'],
    ['Suma los costes por pieza', 'Mensual y por usuario.'],
    ['Añade el coste de personas', 'Horas al mes de mantenimiento y revisión.'],
    ['Pregunta qué pasa si…', 'Se cae el proveedor, se filtra una clave, se va quien lo hizo.'],
    ['Documenta', 'En una página: piezas, riesgos, costes y responsable.'],
  ],
  regla: 'una app está lista cuando <strong>cada punto de la lista tiene su evidencia</strong> y sabes cuánto cuesta mantenerla.',
  antesDespues: [
    ['«La app es segura, la ha hecho una empresa seria».',
     'Lista de diez puntos con evidencia: dos fallaban (tabla sin reglas y copias sin probar). Se corrigieron antes de usarla con datos reales.',
     'Evidencia, no reputación'],
  ],
  decision: { cab: ['Si…', 'Haz esto'], filas: [
    ['Falta evidencia de un punto', 'No se usa con datos reales hasta tenerla.'],
    ['El coste por usuario crece mucho', 'Revisa la IA dentro y el plan de base de datos.'],
    ['No hay responsable', 'No está lista.'],
    ['Es de un proveedor', 'La lista va en el contrato o en la aceptación.'],
  ] },
  alarma: 'la seguridad no se comprueba una vez: cada cambio grande (nuevas tablas, nuevos usuarios, nuevo proveedor) obliga a repasar la lista.',
  errores: [
    ['Fiarse de la reputación.', 'Evidencia por punto.'],
    ['Contar solo el alojamiento.', 'Todas las piezas y las personas.'],
    ['Revisar una sola vez.', 'Tras cada cambio grande.'],
  ],
  practica: [
    ['Pasa la lista a esta academia', 'Con la tabla, marca qué puntos cumple esta academia y busca la evidencia de cada uno en la bitácora y en las lecciones.', 15],
    ['Coste de tu P2', 'Estima el coste mensual de tu proyecto P2 por piezas, incluidas las horas.', 10],
  ],
  esencial: {
    resumen: [
      'Diez comprobaciones con evidencia antes de aceptar una app.',
      'Coste = alojamiento + base de datos + IA + pagos + personas.',
      'Preguntar qué pasa si cae el proveedor, se filtra una clave o se va quien lo hizo.',
      'Repasar tras cada cambio grande.',
    ],
    tabla: { titulo: 'Piezas del coste', cab: ['Pieza', 'Cómo se cobra'], filas: [
      ['Alojamiento', 'Gratis o cuota'], ['Base de datos', 'Plan por uso'], ['IA', 'Por token'], ['Pagos', 'Comisión por cobro'], ['Personas', 'Horas al mes'],
    ] },
    plantillas: [
      { tipo: 'Esquema de prompt', donde: 'agente', nombre: 'Auditoría de seguridad en lenguaje llano', uso: 'Para revisar una app con un agente antes de aceptarla.',
        texto: 'Revisa [app / este proyecto] con esta lista y, para cada punto, dime CUMPLE / NO CUMPLE / NO SÉ y la evidencia:\n1. HTTPS · 2. Claves secretas fuera de la web · 3. Reglas por usuario en todas las tablas (prueba con otro usuario y sin sesión) · 4. Registro controlado · 5. Datos personales mínimos · 6. Texto ajeno escapado · 7. Pagos con página alojada y aviso firmado · 8. Cabeceras de seguridad · 9. Copias de seguridad · 10. Responsable y registro de errores.\nNo cambies nada; explícalo para alguien que no programa.' },
    ],
  },
  repaso: [
    ['¿Qué es lo primero que compruebas de una app con usuarios?', 'Que todas las tablas tengan reglas por usuario, probándolo con otro usuario y sin sesión.'],
    ['¿Cuál es el coste que más se olvida?', 'El de las personas que la mantienen y revisan.'],
    ['¿Cuándo repites la revisión?', 'Tras cada cambio grande.'],
  ],
  masAlla: [
    ['De esta lista a tu CV', 'Poder auditar una app con esta lista, sin programar, es exactamente lo que una empresa espera de un responsable de automatización e IA: saber qué pedir y cómo comprobarlo.'],
  ],
  glosario: [
    ['Auditoría', 'Revisión sistemática con evidencia de cada punto.'],
    ['Copia de seguridad', 'Duplicado de los datos para recuperarlos si se pierden.'],
  ],
  fuentes: [
    ['Supabase · API keys', 'https://supabase.com/docs/guides/getting-started/api-keys'],
    ['Stripe · Integration security guide', 'https://docs.stripe.com/security/guide'],
    ['OWASP · Cross Site Scripting Prevention Cheat Sheet', 'https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html'],
  ],
};
