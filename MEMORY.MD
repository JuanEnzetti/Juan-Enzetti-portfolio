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
- Proyectos: "Diario de Estudio" (my-study-diary, SDD + Claude Code) va primero en `projects.repos`, justo después del destacado Demo-Playwright, que siempre queda primero (perfil orientado a IA Automation). La tarjeta del portfolio suma Claude Code, Agentes de IA, Skills y MCP. `.repo-grid` usa 2 columnas fijas (1 en ≤860 px) para que 4 tarjetas queden 2×2.
- Errores a evitar: el preview cachea `styles.css`; forzar recarga (fetch con `cache: 'reload'`) antes de evaluar cambios.
- Deploy: hasta el 2026-11-26 el proyecto de Vercel NO estaba conectado al repo (los deploys del 18/11 fueron manuales/CLI), por eso los push no se publicaban. Se conectó `JuanEnzetti/Juan-Enzetti-portfolio` y se desplegó `main` (08804fa). Si un push no aparece online, revisar primero Vercel → Settings → Git.
- Config de Claude Code (2026-12-03): las skills deben llamarse `SKILL.md` (con `SKILL.MD` no se cargaban). `security-review` pasó a `portfolio-security` porque chocaba con el comando integrado. `qa-reviewer` ahora tiene herramientas de Playwright (necesita el server en :5500 levantado). Hook PostToolUse `.claude/hooks/check-i18n.js` (en `.claude/settings.json`) bloquea si `CONTENT.es` y `CONTENT.en` no tienen la misma estructura (claves y largo de arrays).
