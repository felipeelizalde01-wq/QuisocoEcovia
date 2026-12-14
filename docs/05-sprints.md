# 05. Sprints

Un bloque por sprint. Lo actualiza el agente al terminar cada historia y lo revisa el equipo al cerrar el sprint ([prompts/04-cerrar-sprint.md](../prompts/04-cerrar-sprint.md)).

## Sprint 1 (semana 12)

- **Objetivo:** Construir el flujo funcional base (Paso 1, recarga estándar, compra de boleto y manejo de estado).
- **Historias:** HU1 (Felipe Elizalde), HU2 (Matías Núñez), HU3 (Andrés Lorca), HU4 (Thomas Torres).

### Qué se hizo

| Historia | Qué se construyó | Quién la revisó | Commit |
|---|---|---|---|
| HU1 | Barra superior `ECOVÍA / VIAJA FÁCIL` con indicador de pasos (1–3), pantalla Paso 1 (`#/inicio`) con tarjetas "Recargar tarjeta" y "Comprar boleto único", franja inferior hacia el lector físico sin botón "Atrás", barra inferior fija y botón `Aa Texto grande` (W3C COGA). | TODO (revisión del equipo tras publicar) | `dd8993d` |
| HU2 | Pantalla Paso 2 Recarga (`#/recarga`) con estado animado `Leyendo tarjeta...`, confirmación verde `Tarjeta ****4521 leída - Saldo: $X.XX`, cuadrícula 2×2 ordenada (`$2`, `$5`, `$10`, `$20`) sin pestañas duplicadas y resumen de saldo después de recargar. | TODO (revisión del equipo tras publicar) | `da1601e` |
| HU3 | Capa de persistencia en `js/datos.js` (`localStorage` con prefijo `quiosco-ecovia:`), pantalla Paso 3 (`#/pago`), transición `Procesando tu pago...` (`#/procesando`) y confirmación `¡Pago exitoso!` (`#/exito`), conservando método, monto y saldo actualizado incluso tras recargar la página. | TODO (revisión del equipo tras publicar) | `ab9e785` |
| HU4 | Pantalla Paso 2 Boletos (`#/boletos`) con `Tarifa Normal ($0.35 c/u)` y `Tarifa Reducida ($0.17 c/u)`, controles táctiles `−`/`+`, resumen azul en tiempo real e integración completa con Paso 3 y `¡Pago exitoso!` en 3 pasos. | TODO (revisión del equipo tras publicar) | `e16f3f0` |

### Prueba con el equipo vecino (ficha de la clase)

- **¿Terminó la tarea?** TODO: sí sin ayuda, sí con ayuda o no
- **Dónde se trabó:** TODO
- **Sugerencia:** TODO

### Diferencias con el Figma y decisión

| Diferencia | ¿La dejamos o la corregimos? | Dato o razón |
|---|---|---|
| Se agregó el botón `Aa Texto grande` en la barra superior (junto a `? Ayuda`). | La dejamos | Cumple el punto 4 de "funcionando" (`docs/00-proyecto.md`, accesibilidad cognitiva W3C COGA) y atiende a usuarios adultos mayores (Rosaura Gómez, `docs/01-persona.md`) y la mejora pendiente del P2 sobre baja visión. |
| En el Paso 2 de recarga aún no aparece el teclado numérico de "Monto personalizado", ni en Paso 3 las instrucciones numeradas/modal cancelar ni en "¡Pago exitoso!" la cuenta regresiva/código Ref. | Se completa en Sprints 2 y 3 | Por planificación del backlog (`docs/04-backlog.md`), esas funciones pertenecen a HU5, HU6 y HU7 (Sprint 2) y HU8–HU9 (Sprint 3); así se evita dejar botones sin acción en el Sprint 1. |

### Fidelidad al cerrar el sprint

- **Cómo se ve** (baja, media o alta): TODO (definir al cerrar Sprint 1)
- **Qué hace** (baja, media o alta): TODO (definir al cerrar Sprint 1)

### Al cerrar: qué sigue y qué nos frena

TODO: completar tras activar GitHub Pages y realizar la prueba con el equipo vecino en clase.

<!-- Copien el bloque "Sprint 1" para los sprints 2, 3 y 4. -->
