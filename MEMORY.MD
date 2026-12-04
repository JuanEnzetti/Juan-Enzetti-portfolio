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
- Agentes de IA (2026-12-03, en curso): inspirado en el portfolio de Ernesto Vázquez, pero sin backend aparte. `api/agent.js` (función de Vercel, CommonJS, sin dependencias) con 3 agentes (`sobre-juan`, `test-case-designer`, `bug-report-analyst`) y la cadena gratuita Gemini → Groq → OpenRouter `:free`. Nada de Claude ni proveedores pagos; proyecto de Google SIN facturación para que nunca cobre. Defensas: solo POST, Origin permitido, agentId válido, mensaje ≤ 4000, `max_tokens` 2000, errores genéricos. UI hecha: sección `#agentes` "Laboratorio de Agentes QA" (06, después de Formación —pedido de Juan— y antes de Contacto; eyebrow `06 · agentes`), lista de agentes en el margen + panel; la respuesta pasa por `renderMarkdown` (main.js): escapa TODO y después aplica solo negrita, `código`, títulos # y listas; sin enlaces ni atributos. Mientras espera: puntos + temporizador ("Ejecutando… 2,2 s") + líneas de carga; al terminar "✓ Respondido en X s". Juan pidió NO mostrar qué IA respondió. `max_tokens` 2000 (con 1000 se cortaban) y 25 s por proveedor. Modelo de Gemini: `gemini-flash-lite-latest` (2026-12-04, pedido de Juan; el mismo que usa Ernesto). Con `gemini-flash-latest` una respuesta tardó ~30 s y no se confirmó si respondía Gemini o Groq. Con 7 links el header no entraba entre 861 y 1024 px: ahí se oculta `.brand-name` y `.nav-link` es `nowrap` siempre. Falta: cargar las keys en Vercel, regla de rate limit por IP en el WAF de Vercel (Hobby permite 1). `sobre-juan` lee `js/content.js` con `vm`; ojo: `CONTENT.contact` pisaba los datos de `PROFILE`, por eso van bajo `profile`.
- Config de Claude Code (2026-12-03): las skills deben llamarse `SKILL.md` (con `SKILL.MD` no se cargaban). `security-review` pasó a `portfolio-security` porque chocaba con el comando integrado. `qa-reviewer` ahora tiene herramientas de Playwright (necesita el server en :5500 levantado). Hook PostToolUse `.claude/hooks/check-i18n.js` (en `.claude/settings.json`) bloquea si `CONTENT.es` y `CONTENT.en` no tienen la misma estructura (claves y largo de arrays).
