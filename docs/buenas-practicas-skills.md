# Buenas prácticas para escribir y mantener skills

Ideas tomadas del repositorio de skills de Higgsfield (higgsfield-ai/skills, licencia MIT), revisado el 2026-12-12 y desinstalado después por ser de pago.
Las skills en sí no sirven sin su servicio, pero su **método de trabajo** es de nivel profesional. Se aplicará en nuestro repositorio de skills propio y en las skills y agentes de este proyecto.

## 1. Una descripción que diga cuándo SÍ y cuándo NO
La descripción decide cuándo se activa la skill. Formato con tres partes, de 1.024 caracteres como máximo:
```
<Qué hace, en una frase.>
Úsala cuando: "<frase típica>", "<frase típica>"…
Encadena con: <otra skill> cuando…
NO para: <caso A> (usa <skill A>), <caso B> (usa <skill B>).
```
Lo que más ayuda es el **«NO para»**. Evita que una skill se meta donde no toca. Es justo lo que le falta a `landing-page-design`, que hoy se activa con «cualquier interfaz web».

## 2. La regla de las 300 líneas
`SKILL.md` se carga entero cada vez que la skill se activa, y cada línea cuesta tokens y tiempo.
- **Se queda en SKILL.md** lo necesario para decidir qué hacer: las etapas, los árboles de decisión y las reglas de cada turno.
- **Va a `references/`** lo que solo hace falta después de decidir: tablas de comandos, galerías de prompts y soluciones de errores.
- **Prueba:** si quitar una sección no impide decidir el siguiente paso, esa sección va a `references/`.

## 3. Escenarios de prueba (evals)
Una skill es texto, y el texto se desvía con cada cambio. Para no editar a ciegas:
- **Escenario** = petición del usuario + comportamiento esperado + nota (aprobado / parcial / fallo).
- **Ronda** = pasar todos los escenarios en una sesión nueva, anotando el commit, la fecha y el resultado de cada uno.
- **Cuándo se añade un escenario:** cada vez que un fallo solo se detecta a mano, se convierte en escenario para que no vuelva a pasar.
- **«Decisiones clave (no revisar sin datos)»:** una decisión respaldada por varias rondas se anota con su porqué y su cifra. Quien quiera cambiarla tendrá que traer otros datos.

## 4. Un validador automático
Un script comprueba en cada cambio que:
- el nombre de la skill coincide con su carpeta,
- la descripción tiene «Úsala cuando» y «NO para», y no pasa de 1.024 caracteres,
- cada `references/X.md` citado existe y no hay archivos huérfanos,
- la skill es autocontenida: no usa `../`, así que se puede instalar sola.

Es lo mismo que ya hace `herramientas/validar-tema.js` con las lecciones, aplicado a las skills.

## 5. Aprobaciones explícitas y guardadas
- **Nunca deducir una aprobación** del silencio, de que algo «salió bien» ni de la preferencia de la IA.
- **Guardar lo aprobado** en un archivo de estado y no rehacerlo a mano.
- **Si cambia algo aprobado, se rehace solo lo que depende de ello**, no todo.

Encaja con nuestra regla «enseñar un prototipo y pedir aprobación antes» de las decisiones visuales.

## 6. Preguntar poco y bien
- Preguntar solo lo que bloquea, en un único bloque breve.
- No volver a preguntar el alcance cuando ya se ha decidido.
- No inventar datos del cliente: posicionamiento, cifras, precios o certificaciones. Si falta un dato, se marca como pendiente.

## 7. La fuente de verdad, consultada en el momento
No inventar nombres de modelos ni de comandos: se consulta el catálogo actual antes de usarlos. Equivale a nuestra regla de citar fuentes oficiales verificadas el mismo día.

## Lo que NO copiamos
Su regla «no estimes el coste salvo que te lo pidan» está pensada para vender créditos. Nosotros hacemos lo contrario: **el coste se estima y se aprueba antes de gastar**.
