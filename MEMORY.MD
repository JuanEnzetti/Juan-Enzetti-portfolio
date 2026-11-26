## Memoria
- Al empezar, lee `MEMORY.md` para conocer el estado del proyecto y las decisiones
tomadas.
- Al terminar una tarea, actualízalo: estado actual, decisiones importantes (con su
porqué) y errores a evitar.
- Mantenlo breve (máximo ~50 líneas): resume o elimina lo que ya no aporte.
- Si algo se convierte en una regla permanente, propón moverlo a `AGENTS.md` en lugar de
dejarlo en la memoria.
- No guardes nunca datos sensibles (claves, tokens, datos personales).

## Estado actual (2026-11-26)
- Rediseño visual "Informe de QA" aplicado (solo diseño, sin cambios de contenido).
  - Tipografías: Schibsted Grotesk (todo) + IBM Plex Mono (solo herramientas, fechas, números de sección).
  - Paleta: grafito azulado (no negro), azul cobalto como color de firma (CTA, títulos, links); verde solo para "aprobado" (checks, puesto actual, certificaciones).
  - Layout: columna de margen `--rail` con número de sección / fechas; skills y experiencia como filas con reglas, no tarjetas.
  - Hero: panel "corrida de tests" con los stats; es la única animación automática. Un "+" final en el valor se envuelve en `.run-plus` (más chico, fuera del flujo) para que los números queden alineados a la derecha.
- Decisiones: `.reveal` quedó neutralizado en CSS (el JS sigue agregando la clase, pero no anima) para no tener fade en cada sección. Se quitaron `.hero-bg` (gradientes + grilla) y el `//` de los eyebrows.
- Errores a evitar: el preview cachea `styles.css`; forzar recarga (fetch con `cache: 'reload'`) antes de evaluar cambios.
