---
name: portfolio-security
description: Audita el portfolio en busca de credenciales expuestas, información sensible, vulnerabilidades XSS, configuraciones inseguras, dependencias riesgosas y problemas de seguridad frontend. No modifica archivos sin autorización.
user-invocable: true
disable-model-invocation: true
---

# Skill: Security Review

## Objetivo

Realizar una auditoría de seguridad del portfolio.
La revisión debe enfocarse en riesgos reales y evidencias encontradas en el código.

## 1. Credenciales e información sensible

Buscar posibles exposiciones de:

- API keys.
- Tokens de acceso.
- Credenciales.
- Contraseñas.
- Variables de entorno.
- Tokens de Claude o Anthropic.
- Tokens de GitHub.
- Credenciales de Vercel.
- Información privada.

Revisar también:

- Archivos de configuración.
- Archivos JSON.
- Archivos de entorno.
- Historial de Git cuando corresponda.
- Archivos que deberían estar excluidos del repositorio.

No mostrar el valor completo de un secreto encontrado en el reporte.

## 2. Seguridad frontend

Analizar:

- Uso de innerHTML.
- Interpolaciones dinámicas.
- Posibles vulnerabilidades XSS.
- Manipulación del DOM.
- Validación de datos externos.
- Uso de localStorage.
- URLs dinámicas.
- Enlaces externos.
- Recursos de terceros.

## 3. Configuración

Revisar:

- .gitignore.
- Configuración de Vercel.
- Configuración de GitHub.
- Archivos públicos.
- Headers de seguridad cuando existan.
- Configuración de recursos externos.

## 4. Dependencias

Si existen dependencias:

- Identificar versiones.
- Revisar vulnerabilidades conocidas.
- Detectar paquetes innecesarios.
- Identificar dependencias abandonadas.

No instalar herramientas sin autorización.

## 5. Clasificación

CRITICAL: exposición de credenciales activas o vulnerabilidad crítica.
HIGH: vulnerabilidad explotable con impacto importante.
MEDIUM: configuración insegura o riesgo condicionado.
LOW: debilidad menor.
INFO: recomendación preventiva.

## 6. Restricciones

- No modificar archivos.
- No revocar credenciales.
- No eliminar información.
- No publicar datos encontrados.
- No ejecutar acciones destructivas.
- No asumir que una credencial es válida sin comprobarlo.

## 7. Reporte

Presentar:

1. Alcance de la auditoría.
2. Archivos inspeccionados.
3. Hallazgos.
4. Severidad.
5. Evidencia redactada.
6. Impacto potencial.
7. Recomendación de remediación.
8. Riesgos pendientes.

Diferenciar claramente entre vulnerabilidades confirmadas y riesgos potenciales.

La auditoría debe ser de solo lectura.
