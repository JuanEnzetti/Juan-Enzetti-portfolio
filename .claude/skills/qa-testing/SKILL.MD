---
name: qa-testing
description: Realiza pruebas funcionales, regresión, exploratorias y de interfaz del portfolio. Utiliza Playwright MCP cuando esté disponible. Identifica defectos y genera reportes sin corregirlos automáticamente.
user-invocable: true
disable-model-invocation: true
---

# Skill: QA Testing

## Objetivo

Validar la calidad funcional y visual del portfolio antes de aprobar cambios.

## 1. Preparación

Antes de probar:

- Leer CLAUDE.md
- Identificar los archivos modificados.
- Comprender el comportamiento esperado.
- Identificar funcionalidades afectadas.
- Revisar pruebas existentes.

## 2. Pruebas funcionales

Comprobar:

- Navegación entre secciones.
- Menú de escritorio.
- Menú mobile.
- Cambio de idioma.
- Cambio de tema claro/oscuro.
- Persistencia de preferencias.
- Descarga del CV.
- Enlaces a GitHub.
- Enlaces a LinkedIn.
- Enlaces a proyectos.
- Botones y elementos interactivos.

## 3. Pruebas de interfaz

Utilizar Playwright MCP si está disponible.

Verificar:

- Desktop.
- Tablet.
- Mobile.
- Desbordamientos horizontales.
- Elementos superpuestos.
- Textos cortados.
- Menús fuera de pantalla.
- Elementos que no respondan correctamente.

## 4. Pruebas de internacionalización

Comprobar:

- Que español e inglés estén disponibles.
- Que el contenido no tenga campos faltantes.
- Que las secciones estén presentes en ambos idiomas.
- Que los botones tengan sus respectivas traducciones.
- Que no se mezclen idiomas accidentalmente.

## 5. Pruebas de accesibilidad

Comprobar:

- Navegación por teclado.
- Foco visible.
- Contraste.
- Etiquetas accesibles.
- Jerarquía de encabezados.
- Textos alternativos.
- Preferencias de movimiento reducido.

No asumir que una auditoría visual equivale a una certificación WCAG.

## 6. Clasificación de defectos

CRITICAL: problema de seguridad o bloqueo crítico.
HIGH: funcionalidad importante rota.
MEDIUM: comportamiento incorrecto limitado.
LOW: defecto visual o menor.
INFO: oportunidad de mejora.

## 7. Evidencias

Para cada defecto registrar:

- ID.
- Severidad.
- Entorno.
- Pasos para reproducir.
- Resultado esperado.
- Resultado obtenido.
- Evidencia disponible.
- Archivo involucrado.

## 8. Restricciones

- No modificar código.
- No corregir defectos.
- No inventar resultados.
- No afirmar que se ejecutaron pruebas que no se realizaron.
- No aprobar funcionalidades que no pudieron verificarse.

## 9. Reporte final

Presentar:

1. Resumen de ejecución.
2. Casos probados.
3. Casos aprobados.
4. Casos fallidos.
5. Casos bloqueados.
6. Defectos encontrados.
7. Evidencias.
8. Riesgos pendientes.

Finalizar con una conclusión objetiva sobre la calidad del cambio.
