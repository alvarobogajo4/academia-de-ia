---
name: nuevo-modulo
description: Crea una lección completa de la academia "Curso Claude" (formato máster) a partir de su id en el temario. Úsalo cuando el usuario escriba /nuevo-modulo pilar/leccion.
argument-hint: "<pilar>/<leccion>  (ej.: conexiones/mcp)"
disable-model-invocation: true
---

# /nuevo-modulo — crear una lección de la academia

Lección pedida: **$ARGUMENTS**

Sigue estos pasos en orden. No te saltes ninguno: este comando existe para que el proceso sea siempre el mismo.

## 1. Localizar la lección
- Busca el pilar y la lección en `js/datos/curriculo.js` (formato `pilar/leccion`, por ejemplo `conexiones/mcp`).
- Si el argumento no existe o es ambiguo, **detente** y enseña al usuario las lecciones disponibles de ese pilar. No inventes ids.
- Si ya existe `modulos/<nn>-<pilar>/<leccion>.js`, **detente** y pregunta si quiere rehacerla.

## 2. Investigar antes de escribir
- Consulta la documentación oficial (code.claude.com/docs, docs.anthropic.com) para cada dato concreto: nombres de archivos, campos, comandos, límites, precios.
- Anota las fuentes en `docs/fuentes.md`, en una sección con el nombre de la lección y la fecha.
- Si un dato no se puede confirmar, no lo pongas, o márcalo como aproximado.

## 3. Diseñar la lección (formato máster, ver CLAUDE.md)
Antes de escribir código, decide y resume en 4 líneas:
1. **Encargo**: un problema real de negocio, RR. HH. o finanzas que la lección resuelve.
2. **Concepto**: por qué y cuándo (Magia Explicada).
3. **Práctica interactiva**: algo que el alumno hace en la web (simulador, constructor, comparador…), no solo leer.
4. **Reto**: qué aplica después a su proyecto real (ver `js/datos/proyectos.js`).
Si la lección es una "Decisión de arquitecto", la práctica debe entrenar **la decisión** (elegir entre opciones y ver por qué).

## 4. Escribir el archivo
Crea `modulos/<nn>-<pilar>/<leccion>.js` con esta forma:

```js
// Pilar <nn>, lección "<título>"
// Fuente: <url> (ver docs/fuentes.md)
(function () {
  const { encargo, porQueCuando, apartado, caja, practica, reto, codigo, fuente } = window.Piezas;

  window.LECCIONES['<pilar>/<leccion>'] = {
    html: (ctx) => `
      ${encargo({ cita: '…', quien: '…', texto: '…' })}
      <section class="space-y-5">${apartado('…')}${porQueCuando('…', '…')}</section>
      ${practica('…', `<div class="p-5">…</div>`)}
      ${reto('…')}
      ${fuente('…')}
    `,
    init(raiz, ctx) { /* interacción de la práctica */ },
  };
})();
```

Reglas de diseño (tokens de CLAUDE.md):
- Usa solo las piezas de `js/piezas.js` y las clases de color `senal`, `piloto` (solo decisiones), `ok`, `tinta`, `tenue`, `borde`, `panel`, `fondo`.
- Sin etiquetas en MAYÚSCULAS, sin texto en monoespaciada salvo código real, sin animaciones nuevas.
- Textos en español, frases cortas, lectura de menos de 70 caracteres por línea.
- Busca elementos dentro de `raiz` (`raiz.querySelector`), nunca en `document`.

## 5. Registrar la lección
- En `index.html`, añade `<script src="modulos/<nn>-<pilar>/<leccion>.js"></script>` dentro del bloque de lecciones, justo antes de la línea `<!-- /lecciones -->`, respetando el orden del temario.
- Añade una entrada **al final** de `js/datos/bitacora.js` (fecha de hoy, qué hicimos, por qué, concepto practicado, pilar).

## 6. Verificar (obligatorio)
1. Sintaxis: la comprueba automáticamente el hook `verificar-js` al escribir el archivo. Si avisa de un error, corrígelo antes de seguir.
2. Servir la web (`python -m http.server 8765 --bind 127.0.0.1`) y abrir `#<pilar>/<leccion>` con Playwright o Chrome sin ventana: la consola no debe mostrar errores.
3. Hacer una captura y revisarla: que se lea bien, que la práctica funcione y que nada se salga en el móvil (390 px).

## 7. Cerrar
Resume al usuario en pocas líneas: qué enseña la lección, qué práctica tiene, qué fuentes se usaron y qué has verificado. Después **detente y pregunta** cuál es la siguiente lección.
