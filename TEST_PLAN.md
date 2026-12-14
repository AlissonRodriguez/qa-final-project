# TEST PLAN – QA Automation Framework

## 1. Nombre del proyecto

**Nombre del proyecto:** Proyecto Final – QA Automation

**Tipo de proyecto:** Automatización de pruebas de software.

**Versión:** 1.0

**Responsable:** Alisson Michel Rodriguez Núñez

---

## 2. Aplicaciones bajo prueba

Se trabajará con las siguientes aplicaciones:

### 2.1 TestYard

**URL:** https://testyard.onrender.com/

Entorno diseñado para practicar automatización de pruebas, con APIs, formularios, autenticación y aplicaciones de demostración. Ofrece una API sandbox con documentación OpenAPI y datos aislados mediante un identificador de sandbox lo que permite realizar operaciones CRUD sin interferir con los datos de otros estudiantes.

**Funcionalidades bajo prueba:**

- Web Elements: validación de inputs, botones y formularios.
- Dropdowns: selección de opciones.
- Dynamic Loading: validación de elementos que aparecen dinámicamente después de una espera.
- Login: Inicio de sesión y validación de credenciales.
- Notes App: creación, edición y eliminación de notas.
- API Lab: validación de operaciones HTTP y autenticación.
- API Testing: validación de respuestas de servicios REST.

### 2.2 Practice Software Testing – Toolshop

**URL:** https://practicesoftwaretesting.com/

Aplicación de comercio electrónico de demostración para practicar pruebas funcionales, API Testing y automatización de compras.

**Funcionalidades bajo prueba:**

- Products: listado y detalle de productos.
- Search: búsqueda de productos.
- Categories: filtrado de productos por categoría.
- Brands: filtrado de productos por marca.
- Login: autenticación de usuarios.
- Shopping Cart: agregar y eliminar productos del carrito.
- API: consulta de productos y validación de autenticación.

---

## 3. Objetivo de las pruebas

El objetivo principal es implementar una solución de QA Automation utilizando herramientas open source para automatizar pruebas de APIs y aplicaciones web, integrando su ejecución en un proceso de Continuous Integration.

Las pruebas se encargaran de verificar el correcto funcionamiento de las aplicaciones TestYard y Practice Software Testing mediante pruebas automatizadas de API y de interfaz gráfica, es decir, automatizar flujos funcionales de una aplicación web.

También se pretende implementar buenas prácticas de automatización e integrar la ejecución de las pruebas dentro de un pipeline de integración continua utilizando GitHub Actions. Asi como, generar reportes y evidencias de ejecución cuando se lleven a cabo.

---

## 4. Alcance

El proyecto contempla el desarrollo y ejecución de pruebas automatizadas para las dos aplicaciones seleccionadas, mediante pruebas de servicios REST (API Testing) y pruebas de interfaz gráfica (UI Testing).

### 4.1 Alcance incluido

Se realizarán las siguientes actividades:

- Comprensión de los servicios REST.
- Diseño y ejecución de pruebas de API utilizando Postman.
- Ejecución automatizada de colecciones mediante Newman.
- Automatización de pruebas API utilizando Playwright.
- Automatización de funcionalidades web mediante Playwright.
- Validación de respuestas HTTP y estructuras de datos JSON.
- Validación de formularios, navegación y elementos de interfaz.
- Generación de reportes y evidencia de ejecución.
- Implementación de un workflow de integración continua con GitHub Actions.
- Documentación de los resultados obtenidos.

---

## 5. Funcionalidades que serán probadas

Las funcionalidades se distribuirán entre pruebas de API y pruebas de interfaz gráfica.

### 5.1 TestYard

| Área            | Validaciones                                                 |
| --------------- | ------------------------------------------------------------ |
| Web Elements    | Ingreso de información en campos, funcionamiento de botones. |
| Dropdowns       | Selección y validación de opciones.                          |
| Dynamic Loading | Visibilidad de elementos dinámicos.                          |
| Login           | Inicio de sesión y validación de credenciales.               |
| Notes App       | Crear, editar y eliminar notas.                              |
| API Lab         | Operaciones HTTP y autenticación.                            |
| API Testing     | Códigos HTTP, respuestas y estructura JSON.                  |

### 5.2 Practice Software Testing – Toolshop

| Área          | Validaciones                                         |
| ------------- | ---------------------------------------------------- |
| Products      | Visualización y detalle de productos.                |
| Search        | Búsqueda de productos.                               |
| Categories    | Filtrado de productos por categoría.                 |
| Brands        | Filtrado de productos por marca.                     |
| Login         | Autenticación con credenciales válidas e inválidas.  |
| Shopping Cart | Agregar y eliminar productos del carrito.            |
| API           | Consulta de productos y validación de autenticación. |

### 5.3 Distribución de pruebas automatizadas

| Módulo      | Herramienta      | Actividad            | Cantidad mínima |
| ----------- | ---------------- | -------------------- | --------------- |
| API Testing | Postman + Newman | Pruebas de endpoints | 15              |
| API Testing | Playwright       | Pruebas de servicios | 10              |
| UI Testing  | Playwright       | Pruebas de interfaz  | 10              |
| CI          | GitHub Actions   | Workflow CI          | 1               |
| **Total**   |                  |                      | **35 pruebas**  |

Las cantidades corresponden a los requisitos académicos del proyecto. La selección definitiva de endpoints y funcionalidades dependerá de la disponibilidad y documentación vigente de cada aplicación.

---

## 6. Herramientas utilizadas

| Herramienta        | Uso dentro del proyecto                                 | Descarga                                                                                                      |
| ------------------ | ------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Node.js LTS        | Entorno de ejecución de JavaScript.                     | [Descargar](https://nodejs.org/)                                                                              |
| Visual Studio Code | Desarrollo y edición de scripts.                        | [Descargar](https://code.visualstudio.com/)                                                                   |
| Git                | Control de versiones.                                   | [Descargar](https://git-scm.com/)                                                                             |
| GitHub             | Almacenamiento del repositorio.                         | [Abrir](https://github.com/)                                                                                  |
| Postman            | Diseño y ejecución de pruebas de API.                   | [Descargar](https://www.postman.com/downloads/)                                                               |
| Newman             | Ejecución de colecciones de Postman desde la terminal.  | [Abrir](https://learning.postman.com/docs/collections/using-newman-cli/command-line-integration-with-newman/) |
| Playwright         | Automatización de pruebas API y UI.                     | [Abrir](https://playwright.dev/docs/api-testing)                                                              |
| GitHub Actions     | Integración continua y ejecución automática de pruebas. | [Abrir](https://docs.github.com/en/actions)                                                                   |
| Markdown           | Documentación del proyecto y resultados.                |

---

## 7. Tipos de pruebas

Se implementarán los siguientes tipos de pruebas:

### 7.1 Pruebas funcionales

Verificar que las funcionalidades de ambas aplicaciones cumplan con los comportamientos esperados.

### 7.2 Pruebas de API

Validar los servicios REST mediante solicitudes HTTP, verificando:

- Códigos de estado HTTP.
- Estructura de las respuestas JSON.
- Datos devueltos por los endpoints.
- Comportamiento de los métodos GET, POST, PUT y DELETE cuando estén disponibles.
- Validaciones de autenticación.

### 7.3 Pruebas de interfaz gráfica (UI)

Validar la interacción del usuario con los elementos visuales de las aplicaciones, incluyendo formularios, botones, menús, productos y carrito de compras.

### 7.4 Pruebas negativas

Verificar el comportamiento de las aplicaciones cuando se ingresan datos incorrectos, campos vacíos o credenciales inválidas.

### 7.5 Pruebas de regresión

Comprobar que los cambios realizados no afecten funcionalidades que anteriormente funcionaban correctamente.

### 7.6 Pruebas Smoke

Verificar que las funcionalidades principales de las aplicaciones estén operativas antes de ejecutar pruebas más específicas.

### 7.7 Pruebas de integración continua

Validar que el workflow de GitHub Actions ejecute correctamente las pruebas automatizadas cuando se realice un Push o Pull Request.

---

## 8. Criterios de aceptación

El proyecto se considerará satisfactorio cuando se cumplan las siguientes condiciones:

1. Se hayan implementado al menos 15 pruebas de API utilizando Postman y Newman.
2. Se hayan implementado al menos 10 pruebas de API utilizando Playwright.
3. Se hayan implementado al menos 10 pruebas de interfaz gráfica utilizando Playwright.
4. Las pruebas validen correctamente los resultados esperados.
5. Las respuestas de los servicios REST cumplan con los códigos HTTP y estructuras de datos definidos para cada escenario.
6. Las funcionalidades principales de ambas aplicaciones operen según los resultados esperados.
7. Los errores identificados estén documentados.
8. Se generen reportes de ejecución de las pruebas.
9. El workflow de GitHub Actions ejecute automáticamente las pruebas configuradas ante Push y Pull Request.
10. El repositorio de GitHub contenga los scripts, colecciones, configuraciones, documentación y evidencias del proyecto.

Los defectos críticos o bloqueantes deberán resolverse o documentarse antes de considerar finalizada la validación.

---

## 9. Riesgos y limitaciones

| Riesgo                                            | Impacto | Mitigación                                                                     |
| ------------------------------------------------- | ------- | ------------------------------------------------------------------------------ |
| Indisponibilidad de las aplicaciones externas     | Alto    | Verificar la disponibilidad de los ambientes antes de ejecutar las pruebas.    |
| Cambios en los endpoints de las API               | Alto    | Consultar periódicamente la documentación Swagger y OpenAPI.                   |
| Cambios en la interfaz gráfica                    | Medio   | Actualizar los selectores y scripts de Playwright.                             |
| Datos de prueba insuficientes                     | Medio   | Preparar datos válidos e inválidos para los escenarios.                        |
| Limitaciones del entorno de ejecución             | Medio   | Revisar dependencias y configuraciones de Node.js y Playwright.                |
| Fallos en GitHub Actions                          | Medio   | Revisar los logs del workflow y corregir errores de configuración.             |
| Tiempo limitado para el desarrollo                | Medio   | Priorizar las funcionalidades principales y los requisitos mínimos.            |
| Restricciones de las aplicaciones de demostración | Medio   | Ajustar los casos de prueba según las funcionalidades y endpoints disponibles. |

### Limitaciones

- Las pruebas dependen de la disponibilidad de los servidores externos.
- TestYard puede presentar tiempos de respuesta variables debido a su alojamiento.
- Se utilizarán únicamente datos de prueba y usuarios de demostración.
- No se realizarán operaciones de pago reales.
- Las pruebas estarán limitadas a las funcionalidades y endpoints disponibles en las aplicaciones.
- La ejecución de pruebas dependerá de las configuraciones y recursos disponibles en GitHub Actions.

---

**Fin del documento – TEST_PLAN.md**
