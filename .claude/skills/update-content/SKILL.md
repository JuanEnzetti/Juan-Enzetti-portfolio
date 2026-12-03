---
name: update-content
description: Actualiza información profesional del portfolio, incluyendo experiencia laboral, proyectos, habilidades, certificaciones, educación, enlaces y textos en español e inglés. Utilizar cuando el usuario solicite modificar contenido.
user-invocable: true
disable-model-invocation: true
---

# Skill: Update Content

## Objetivo

Actualizar el contenido del portfolio sin romper su estructura ni su funcionamiento.

## Archivo principal

js/content.js

Antes de modificarlo:

1. Leer su estructura completa.
2. Identificar los objetos correspondientes a ES y EN.
3. Comprender cómo main.js consume los datos.
4. Identificar campos obligatorios y opcionales.

## Áreas que puede actualizar

- Presentación profesional.
- Experiencia laboral.
- Descripción de puestos.
- Tecnologías y herramientas.
- Habilidades.
- Proyectos.
- Repositorios.
- Certificaciones.
- Formación académica.
- Información de contacto.
- Estadísticas y textos del portfolio.

## Reglas

- Mantener la estructura de objetos existente.
- Actualizar español e inglés.
- No eliminar información sin autorización.
- No inventar experiencia laboral.
- No inventar tecnologías.
- No inventar resultados profesionales.
- No alterar URLs proporcionadas.
- No modificar estilos.
- No modificar la lógica de renderizado salvo autorización expresa.

## Validaciones

Después de modificar:

1. Comprobar sintaxis JavaScript.
2. Comparar las estructuras de ES y EN.
3. Detectar campos faltantes.
4. Comprobar que no existan valores undefined.
5. Revisar que los textos no rompan el diseño.
6. Comprobar que los enlaces sean válidos sintácticamente.

## Informe

Informar:

- Información modificada.
- Idiomas actualizados.
- Archivos afectados.
- Validaciones realizadas.
- Problemas pendientes.

No declarar finalizada una modificación si una de las traducciones quedó incompleta.
