# 03. Prototipo de Figma

- **Enlace al archivo de Figma** (con permiso de vista): https://www.figma.com/proto/Gvxzo9iBbaCuVJPnyRVt20/Ecovia?node-id=3-2912&starting-point-node-id=3%3A2848&t=B4NCYsDUA0R40qzP-1
- **Flujo principal** (en orden):
  - **Recarga de tarjeta:** Paso 1 (`¿Qué deseas hacer?`) → Leyendo tarjeta → Paso 2 (`Elige el monto de recarga`) → Paso 3 (`Confirma y paga tu recarga`) → `Procesando tu pago...` → `¡Pago exitoso!`
  - **Compra de boleto único:** Paso 1 (`¿Qué deseas hacer?`) → Paso 2 (`¿Cuántos boletos necesitas?`) → Paso 3 (`Confirma y paga tus boletos`) → `Procesando tu pago...` → `¡Pago exitoso!`
  - **Transversales:** Modal de confirmación de cancelación (`¿Está seguro que desea cancelar la operación?`), Modal de inactividad (`¿Sigues ahí?`) y botón fijo `? Ayuda` en la barra superior.

## Barra superior compartida (Pasos 1 a 3)

- **Marca (izquierda):** `ECOVÍA` / `VIAJA FÁCIL`
- **Indicador de pasos (centro):** `1. Método` — `2. Monto/Boletos` — `3. Pagar` (los pasos completados muestran un visto; el paso actual resalta en azul sólido `#0055B8`). *(En "Procesando tu pago..." y "¡Pago exitoso!" se oculta el indicador de pasos).*
- **Botón derecho:** `? Ayuda` *(en el prototipo de Figma el botón está presente en todas las pantallas, aunque el modal de ayuda se implementará en HU9 del Sprint 3).*

## Pantallas

### Pantalla 1: Paso 1 — Elegir método (estado inicial y seleccionado)

![Paso 1 inicio](figma/01-paso1-inicio.png)

![Paso 1 Recargar tarjeta seleccionada](figma/02-paso1-recarga-seleccionada.png)

- **Para qué sirve:** Punto de entrada del quiosco; permite elegir entre recargar tarjeta o comprar boleto único con señalización directa hacia el lector físico inferior, sin botón "Atrás".
- **Textos exactos:**
  - Título: `Paso 1: ¿Qué deseas hacer?`
  - Subtítulo: `Elige una opción para comenzar tu viaje.`
  - Tarjeta izquierda: `Recargar tarjeta` / `Acerca tu tarjeta al lector inferior o toca aquí`
  - Tarjeta derecha: `Comprar boleto único` / `Viaje individual sin tarjeta`
  - Franja informativa: `↓ El lector de tarjetas está debajo de la pantalla.`
  - Barra inferior: `× Cancelar` | `Siguiente →` *(deshabilitado hasta elegir opción)*
- **Qué pasa al tocar cada botón:**
  - Tocar `Recargar tarjeta` o `Comprar boleto único` resalta la tarjeta seleccionada en azul celeste y habilita `Siguiente →`.
  - `Siguiente →` lleva a `Leyendo tarjeta...` (si eligió recargar) o a `Paso 2: ¿Cuántos boletos necesitas?` (si eligió boleto único).
  - `× Cancelar` reinicia la selección o abre confirmación.

### Pantalla 2: Leyendo tarjeta (transición al Paso 2 de recarga)

![Leyendo tarjeta](figma/03-paso2-leyendo-tarjeta.png)

- **Para qué sirve:** Dar retroalimentación inmediata mientras el quiosco lee la tarjeta Ecovía en el lector inferior.
- **Textos exactos:**
  - Título: `Paso 2: Elige el monto de recarga`
  - Subtítulo: `Selecciona un monto o ingresa uno personalizado.`
  - Banner azul con indicador de carga: `Leyendo tarjeta...`
  - Botones de monto (deshabilitados durante la lectura): `$2`, `$5`, `$10`, `$20`
  - Panel personalizado (deshabilitado): `Monto personalizado`, `$ 0.00`, `Monto a recargar`, `Saldo después de recargar: $0.00`, `$0.00`
  - Teclado numérico (deshabilitado): `1`–`9`, `0`, botón borrar
  - Barra inferior: `← Atrás` | `× Cancelar` | `Siguiente →` *(deshabilitado)*
- **Qué pasa al tocar cada botón:** Avanza automáticamente tras la lectura a la pantalla activa de Paso 2 Recarga.

### Pantalla 3: Paso 2 — Elige el monto de recarga (default, monto seleccionado y validación máxima)

![Paso 2 recarga inicial](figma/04-paso2-recarga.png)

![Paso 2 recarga con $2 seleccionado](figma/05-paso2-recarga-seleccionada.png)

![Paso 2 recarga error monto máximo](figma/06-paso2-recarga-error-maximo.png)

- **Para qué sirve:** Mostrar la tarjeta leída y su saldo actual, ofrecer montos rápidos ordenados (*Grid of Equals*) y permitir un monto personalizado en dólares enteros (HU8 en Sprint 3).
- **Textos exactos:**
  - Título: `Paso 2: Elige el monto de recarga`
  - Subtítulo: `Selecciona un monto o ingresa uno personalizado.` *(En Figma aparece temporalmente "Teclado de demostración: 5 → 50 → 500; usa borrar para corregir." por limitación del prototipo estático; en la app funcional funciona todo el teclado).*
  - Banner verde: `Tarjeta ****4521 leída - Saldo: $0.50` *(el saldo se actualiza con `localStorage`)*.
  - Cuadrícula de montos: `$2`, `$5`, `$10`, `$20`
  - Panel de monto personalizado: `Monto personalizado`, campo `$` (`0.00`), `Monto a recargar`, `Saldo después de recargar: $X.XX`, total `$X.XX`
  - Mensaje de error por monto máximo: `El monto máximo de recarga es $100.00`
  - Teclado numérico: `1`–`9`, `0`, borrar *(sin punto decimal)*
  - Barra inferior: `← Atrás` | `× Cancelar` | `Siguiente →`
- **Qué pasa al tocar cada botón:**
  - Tocar `$2`, `$5`, `$10` o `$20` resalta el monto en azul sólido `#0055B8` con visto, actualiza `Monto a recargar` y `Saldo después de recargar`, y habilita `Siguiente →`.
  - Ingresar dígitos en el teclado numérico actualiza el monto entero; si supera `$100.00` (o es `$0`), muestra aviso en rojo y deshabilita `Siguiente →`.
  - `← Atrás` vuelve al Paso 1; `× Cancelar` abre el modal de cancelar; `Siguiente →` lleva al Paso 3 de recarga.

### Pantalla 4: Paso 2 — Comprar boleto único

![Paso 2 boletos inicial](figma/07-paso2-boletos.png)

![Paso 2 boletos con 1 tarifa normal](figma/08-paso2-boletos-seleccionado.png)

- **Para qué sirve:** Permitir elegir la cantidad de boletos por tipo de tarifa viendo el total en tiempo real.
- **Textos exactos:**
  - Título: `Paso 2: ¿Cuántos boletos necesitas?`
  - Subtítulo: `Usa − y + para elegir la cantidad de cada tarifa.`
  - Fila 1: `Tarifa Normal` / `$0.35 c/u` / `Por boleto` / controles `−` `0` `+` / `Subtotal` `$0.00`
  - Fila 2: `Tarifa Reducida (Estudiante/3ra edad)` / `$0.17 c/u` / `Por boleto` / controles `−` `0` `+` / `Subtotal` `$0.00`
  - Tarjeta azul derecha: `Resumen` / `Total de boletos` / `TOTAL A PAGAR` / `$0.00` / `Aún no has agregado boletos.`
  - Nota informativa (0 boletos): `ⓘ Selecciona al menos un boleto para continuar.`
  - Nota informativa (≥1 boleto): `ⓘ Revisa tu selección y presiona Siguiente para continuar.`
  - Barra inferior: `← Atrás` | `× Cancelar` | `Siguiente →`
- **Qué pasa al tocar cada botón:**
  - `+` y `−` incrementan o disminuyen la cantidad de cada tarifa, recalculan subtotales, total de boletos y `TOTAL A PAGAR`, y habilitan `Siguiente →` cuando hay al menos 1 boleto.
  - `← Atrás` vuelve al Paso 1; `× Cancelar` abre el modal de cancelar; `Siguiente →` lleva al Paso 3 de boletos.

### Pantalla 5: Paso 3 — Confirma y paga (Recarga y Boletos)

![Paso 3 pago recarga](figma/09-paso3-pago-recarga.png)

![Paso 3 pago boletos](figma/10-paso3-pago-boletos.png)

- **Para qué sirve:** Mostrar el resumen final de la operación, aclarar que la máquina entrega vuelto e indicar en pasos numerados cómo pagar y confirmar.
- **Textos exactos (Recarga):**
  - Título: `Paso 3: Confirma y paga tu recarga`
  - Subtítulo: `Revisa el monto antes de realizar el pago.`
  - Tarjeta azul izquierda: `Recargar tarjeta` / `Tarjeta ****4521` / `Saldo inicial` `$X.XX` / `Saldo después de recargar` `$X.XX`
  - Tarjeta azul derecha: `TOTAL A PAGAR` / `$X.XX` / `Monto de recarga`
- **Textos exactos (Boletos):**
  - Título: `Paso 3: Confirma y paga tus boletos`
  - Subtítulo: `Revisa las cantidades y las tarifas antes de realizar el pago.`
  - Tarjeta azul izquierda: `Comprar boleto único` / `N × Tarifa Normal ($0.35 c/u)` (y/o `Tarifa Reducida`) / `Total de boletos`
  - Tarjeta azul derecha: `TOTAL A PAGAR` / `$X.XX` / `N boleto(s) · Viaje individual`
- **Textos compartidos en Paso 3:**
  - Insignia verde: `Esta máquina entrega vuelto en efectivo`
  - Instrucciones:
    - `1. Inserte tarjeta, billetes o monedas en el lector`
    - `2. Presione Confirmar pago`
  - Botón principal: `✓ Confirmar pago`
  - Barra inferior: `← Atrás` | `× Cancelar`
- **Qué pasa al tocar cada botón:**
  - `✓ Confirmar pago` guarda el estado/saldo actualizado en `localStorage`, muestra `Procesando tu pago...` y luego pasa a `¡Pago exitoso!`.
  - `← Atrás` vuelve al Paso 2 conservando la selección; `× Cancelar` abre el modal de confirmación de cancelación.

### Pantalla 6: Procesando tu pago

![Procesando tu pago](figma/11-procesando-pago.png)

- **Para qué sirve:** Informar que el pago está en proceso para evitar que el usuario retire la tarjeta o dinero antes de tiempo.
- **Textos exactos:**
  - Título: `Procesando tu pago...`
  - Subtítulo: `No muevas el dinero ni la tarjeta del lector. Esto tarda solo unos segundos.`
- **Qué pasa:** Tras una breve espera simulada, avanza automáticamente a `¡Pago exitoso!`.

### Pantalla 7: ¡Pago exitoso! (Recarga y Boletos)

![Pago exitoso recarga](figma/12-pago-exitoso-recarga.png)

![Pago exitoso boletos](figma/13-pago-exitoso-boletos.png)

- **Para qué sirve:** Cerrar el ciclo de evaluación de Norman confirmando el pago, entregando código de referencia ante reclamos e indicando dónde retirar tarjeta o boletos antes de volver al inicio.
- **Textos exactos:**
  - Título: `¡Pago exitoso!`
  - Subtítulo (Recarga): `Tu tarjeta fue recargada. Retírala del lector.`
  - Subtítulo (Boletos): `Tus boletos están listos.`
  - Código de referencia: `Ref: ECO-XXXX` *(ejemplo en Figma: `Ref: ECO-8492`; único por transacción)*
  - Cuenta regresiva: `Esta pantalla se cerrará en 10 s`
  - Botón principal: `Finalizar`
  - Indicador inferior verde con flecha `↓`: `Retire su tarjeta aquí` (Recarga) / `Retire sus boletos aquí` (Boletos)
- **Qué pasa al tocar cada botón:** Tocar `Finalizar` o esperar a que termine la cuenta regresiva de 10 s limpia la operación actual y vuelve al Paso 1.

### Pantalla 8: Modales de seguridad (Cancelar e Inactividad)

![Modal de cancelación](figma/14-modal-cancelar.png)

![Modal de inactividad](figma/15-modal-inactividad.png)

- **Modal de cancelación (HU5):**
  - Título: `¿Está seguro que desea cancelar la operación?`
  - Subtítulo: `Se perderá lo que seleccionaste y volverás al inicio.`
  - Botones: `No, continuar` (azul sólido, cierra el modal y mantiene la pantalla) | `Sí, cancelar` (rojo claro, cancela y vuelve al Paso 1).
- **Modal de inactividad:**
  - Título: `¿Sigues ahí?`
  - Subtítulo: `Por tu seguridad, la sesión se cerrará en unos segundos si no continúas.`
  - Botones: `Terminar` (vuelve al Paso 1) | `Continuar` (reanuda la pantalla actual).

## Cambios del P2 respecto a la interfaz original

| Cambio realizado (Principio HCI) | Dato que lo justifica (con su n) | Pantalla |
|---|---|---|
| **Navegación global consistente:** fijar `× Cancelar` en el centro inferior (Pasos 1–3), mantener `? Ayuda` fija arriba a la derecha (Pasos 1–3) y eliminar `Atrás` del Paso 1 (*Memoria Espacial y Consistencia*). | Encuesta (`n = 24`): T3 registró menor éxito (92%, 22 de 24). Línea Base (`n = 2`): Javier cometió 1 error al tocar "Volver". Entrevistas: E3 dudó al buscar "Cancelar" y señaló que sobraba "Atrás" en Paso 1; E2 notó que "Ayuda" desaparecía. | Paso 1, 2 y 3 |
| **Confirmación de cancelación:** modal `¿Está seguro que desea cancelar la operación?` con `No, continuar` y `Sí, cancelar` (*Exploración Segura*). | Encuesta (`n = 24`): solicitud de confirmación. Línea Base (`n = 2`): Elena tardó 25 s por precaución. Entrevista E3: esperaba confirmación. | Paso 3 (Modal) |
| **Selección de montos y limpieza:** cuadrícula 2×2 (`$2`, `$5`, `$10`, `$20`) ordenada de izquierda a derecha, sin pestañas repetidas ni punto decimal en el teclado (*Grid of Equals*). | Encuesta (`n = 24`): T2 tuvo la menor facilidad percibida (SEQ 5,29/7; 29% neutral) y brecha en montos iniciales. Entrevista E2: pidió montos de $2/$5, orden limpio y dudó del punto decimal. | Paso 2 (Recarga) |
| **Feedback e indicador físico:** estado `Leyendo tarjeta...` animado en Paso 2 e ilustración + franja `↓ El lector de tarjetas está debajo de la pantalla.` en Paso 1 (*Visibilidad del Estado*). | Línea Base (`n = 2`): Elena tardó 42 s y necesitó ayuda. Encuesta (`n = 24`): el lector pasaba desapercibido. Entrevista E2: confundió botones grises con pantalla bloqueada. | Paso 1 y Paso 2 |
| **Claridad en pago:** orden numerado de acción (`1. Inserte tarjeta, billetes o monedas en el lector`, `2. Presione Confirmar pago`), íconos grandes e insignia verde `Esta máquina entrega vuelto en efectivo` (*Jerarquía Visual*). | Encuesta (`n = 24`): satisfacción general 3,83/5 y confusión sobre cuándo ingresar efectivo. Entrevistas E1 y E3: dudas sobre orden de pago y aviso de cambio. | Paso 3 |
| **Cierre informativo (`¡Pago exitoso!`):** cuenta regresiva (`Esta pantalla se cerrará en 10 s`), flecha `↓` hacia la bandeja de retiro y código de reclamos `Ref: ECO-XXXX` (*Brecha de Evaluación*). | Entrevista E1: solicitó contador antes del reinicio, señalización a la bandeja inferior y código de soporte ante reclamos. | Confirmación |
