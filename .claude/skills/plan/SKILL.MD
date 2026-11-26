---
name: plan
description: Analiza una solicitud de modificación, funcionalidad nueva o refactorización del portfolio y genera un plan técnico detallado antes de implementar. Utilizar antes de realizar cambios importantes.
user-invocable: true
disable-model-invocation: true
---

## Objetivo

Preparar un plan de implementación antes de modificar el portfolio.

## Procedimiento

1. Leer CLAUDE.md y MEMORY.md.
2. Analizar el pedido del usuario.
3. Delegar la investigación al agente planner.
4. Inspeccionar los archivos involucrados.
5. Identificar dependencias e impactos.
6. Detectar riesgos y casos límite.
7. Definir las pruebas necesarias.
8. Presentar el plan al usuario.

## Reglas

- No modificar archivos.
- No crear código.
- No instalar dependencias.
- No ejecutar despliegues.
- No asumir requisitos que el usuario no expresó.
- No omitir riesgos relevantes.
- No comenzar la implementación sin aprobación.

## Resultado esperado

Entregar:

1. Objetivo.
2. Estado actual.
3. Estrategia.
4. Archivos afectados.
5. Riesgos.
6. Casos límite.
7. Pruebas.
8. Decisiones pendientes.

Finalizar solicitando aprobación.

La aprobación debe ser explícita.
