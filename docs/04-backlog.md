# 04. Backlog (Taller ágil, semana 11)

Backlog del Equipo 02 (NRC 5447 — Quiosco de Autoatención Ecovía), ya con las correcciones de la ficha INVEST. El agente solo construye historias que estén en esta tabla.

- **Product Owner (Sprint 1):** Felipe Elizalde Chiriboga
- **Scrum Master (Sprint 1):** Matías Núñez Bonilla

*(Nota de origen: Caso = requisito del Progreso 3; LB = Línea Base, n = 2: Javier y Elena; Encuesta = Encuestas Progreso 2, n = 24; E1–E3 = Entrevistas Progreso 2; T1–T3 = Tareas de prueba. Tamaño: S = 1 punto, M = 2, L = 3).*

| Id | Historia (Como..., quiero..., para...) | Criterio de aceptación (Dado..., cuando..., entonces...) | Origen (dato o hallazgo, con su n) | MoSCoW | Talla | Sprint | Estado |
|---|---|---|---|---|---|---|---|
| HU1 | Como pasajero en hora pico, quiero elegir en el Paso 1 entre "Escanear tarjeta" o "Comprar boleto único" con una guía clara del lector físico para iniciar mi trámite sin dudar dónde colocar la tarjeta. | Dado que estoy en el Paso 1, cuando miro la pantalla, entonces veo dos opciones principales sin botón "Atrás", con una flecha e ícono visible hacia el lector inferior que permite iniciar en menos de 5 s. | Caso (T1/T2). LB (`n = 2`, Elena tardó 42 s). E3 (sobraba botón "Atrás"). | Debe | M | 1 | Pendiente |
| HU2 | Como pasajero que recarga su tarjeta, quiero ver un indicador "Leyendo tarjeta..." y una cuadrícula de montos ordenada ($2, $5, $10, $20) para recargar rápido sin confundirme ni buscar pestañas repetidas. | Dado que acerco mi tarjeta en Paso 2, cuando el sistema la lee, entonces aparece "Leyendo tarjeta..." y luego muestra los montos $2, $5, $10 y $20 ordenados de izquierda a derecha, sin pestañas duplicadas. | Caso (T2). Encuesta (`n = 24`, SEQ 5.29/7, la más baja). E2 (orden y pestañas). | Debe | L | 1 | Pendiente |
| HU3 | Como usuario del quiosco, quiero que el sistema guarde mi selección de método, monto y saldo simulado entre pantallas para completar la compra o recarga de punta a punta en la app funcional. | Dado que elijo "Recargar $20" en Paso 2, cuando avanzo al Paso 3 y confirmo el pago, entonces el resumen conserva "$20.00" y el saldo simulado de la tarjeta se actualiza correctamente. | Caso (la app debe funcionar en el Progreso 3). | Debe | M | 1 | Pendiente |
| HU4 | Como usuario ocasional, quiero comprar un boleto único (tarifa normal) desde el Paso 1 hasta el pago en máximo 3 pantallas para obtener mi pasaje sin pedir ayuda. | Dado que toco "Comprar boleto único" en Paso 1, cuando elijo tarifa normal y confirmo en Paso 3, entonces el total muestra el valor del boleto ($0.35) y paso a la pantalla "¡Pago exitoso!". | Caso (T1). LB (`n = 2`) y Encuesta (`n = 24`, flujo principal de compra). | Debe | M | 1 | Pendiente |
| HU5 | Como pasajero que se equivocó o cambió de idea, quiero tener el botón rojo "Cancelar" fijo en el centro inferior y un aviso de confirmación en el Paso 3 para abortar sin perder mi dinero por error. | Dado que estoy en el Paso 3, cuando toco "Cancelar" (en la misma posición que en Paso 1 y 2), entonces aparece el modal "¿Está seguro que desea cancelar la operación?" con "Sí, cancelar" y "No, continuar". | Caso (T3). Encuesta (`n = 24`, 92% éxito en T3). E3 (posición y seguridad). | Debe | M | 2 | Pendiente |
| HU6 | Como pasajero al momento de pagar, quiero ver pasos numerados para insertar tarjeta o efectivo y un aviso claro sobre el vuelto para saber exactamente qué hacer antes de confirmar. | Dado que estoy en el Paso 3 con un total de $20.00, cuando reviso las instrucciones, entonces veo "1. Inserte tarjeta, billetes o monedas", el aviso sobre el vuelto y el botón "Confirmar pago". | Encuesta (`n = 24`, satisfacción 3.83/5 por dudas al pagar). E1 y E3. | Debe | M | 2 | Pendiente |
| HU7 | Como pasajero que ya pagó, quiero ver una pantalla "¡Pago exitoso!" con cuenta regresiva, flecha hacia la bandeja y código de referencia para retirar mi boleto/recibo y tener respaldo ante reclamos. | Dado que confirmo un pago en Paso 3, cuando se completa la transacción, entonces veo "¡Pago exitoso!", un código de referencia único, flecha hacia la bandeja y "Esta pantalla se cerrará en 10 s" antes de volver al Paso 1. | Caso (cierre de T1/T2). E1 (dudas al finalizar y reclamos). | Debe | S | 2 | Pendiente |
| HU8 | Como usuario que quiere recargar un monto distinto, quiero ingresar un "Monto personalizado" en un teclado numérico sin punto decimal para cargar valores exactos en dólares enteros sin errores. | Dado que toco "Monto personalizado" en Paso 2, cuando ingreso "15" en el teclado numérico (sin punto decimal) y confirmo, entonces el monto pasa a $15.00; si ingreso $0 o vacío, muestra un aviso y no avanza. | Caso (flujo flexible Paso 2). E2 (confusión con punto decimal). | Debería | S | 3 | Pendiente |
| HU9 | Como usuario con dudas durante el trámite, quiero un botón "Ayuda" fijo en la esquina superior derecha en los tres pasos para consultar instrucciones rápidas sin perder mi progreso. | Dado que estoy en Paso 1, 2 o 3, cuando toco "Ayuda" en la esquina superior derecha, entonces se abre una guía breve del paso actual y al cerrarla sigo en la misma pantalla con mis datos intactos. | E2 (pedía ayuda consistente en todos los pasos). | Debería | S | 3 | Pendiente |
| HU10 | Como pasajero con tarjeta física real, quiero conectar el quiosco a un lector NFC real y a la pasarela bancaria del Municipio para pagar con mi tarjeta física sin simulación. | Dado que acerco una tarjeta física real al lector NFC, cuando se procesa el cobro, entonces se debita el saldo real desde la pasarela del Municipio. | Caso (diferenciación real del quiosco). | No esta vez | L | Fuera | No esta vez |

Estados: Pendiente, En curso, Hecha (cumple su criterio y está publicada), No esta vez.

## Justificación de las historias "Debe"

| Historia | Por qué es "Debe" |
|---|---|
| HU1 | Es el punto de partida de T1 y T2; en la Línea Base Elena tardó 42 s por la señalización del lector. |
| HU2 | Resuelve la tarea T2, que obtuvo la dificultad percibida más baja en encuestas (SEQ 5.29/7). |
| HU3 | Sin estado persistente entre pantallas la aplicación no funciona ni se puede medir en el Progreso 3. |
| HU4 | Cubre la tarea T1 (compra de boleto único), uno de los dos flujos centrales del quiosco. |
| HU5 | Cubre la tarea T3 (cancelación segura) y corrige la inconsistencia de posición reportada en E3. |
| HU6 | Ataca la principal causa de baja satisfacción en encuestas (3.83/5): dudas sobre cómo pagar y el vuelto. |
| HU7 | Cierra el ciclo de evaluación de Norman en T1/T2 y responde al reclamo de E1 sobre comprobantes. |

## Plan de sprints

| Sprint | Fechas / Semana | Objetivo en una frase | Historias | Esfuerzo* |
|---|---|---|---|---|
| 1 | Del lun 7 al dom 13 dic (semana 12) | Construir el flujo funcional base (Paso 1, recarga estándar, compra de boleto y manejo de estado). | HU1, HU2, HU3, HU4 | 9 |
| 2 | Del lun 14 al dom 20 dic (semana 13) | Completar el pago seguro con instrucciones claras, cancelación con confirmación y cierre con cuenta regresiva. | HU5, HU6, HU7 | 5 |
| 3 | Del lun 4 al dom 10 ene (semana 14) | Incorporar monto personalizado validado, ayuda contextual fija en todos los pasos y pulido visual. | HU8, HU9 | 2 |
| 4 | Del lun 11 al dom 17 ene (semana 15) | Medir las 3 tareas con usuarios nuevos, comparar contra Línea Base y prototipo, y corregir hallazgos. | Pruebas y correcciones | Reserva |

*\*Puntos con S = 1, M = 2, L = 3. Entre el 21 dic y el 3 ene no hay sprint. HU10 queda fuera del alcance del Progreso 3.*

## Rotación de roles

| Sprint | Product Owner | Scrum Master | Quién toma cada historia |
|---|---|---|---|
| 1 | Felipe Elizalde Chiriboga | Matías Núñez Bonilla | HU1: Felipe Elizalde. HU2: Matías Núñez. HU3: Andrés Lorca. HU4: Thomas Torres. |
| 2 | Matías Núñez Bonilla | Andrés Lorca Tello | Se asigna en la planificación del Sprint 2. |
| 3 | Andrés Lorca Tello | Thomas Torres Roby | Se asigna en la planificación del Sprint 3. |
| 4 | Thomas Torres Roby | Felipe Elizalde Chiriboga | Se asigna en la planificación del Sprint 4. |

## Revisión INVEST

Reescribimos HU3 desde el beneficio del usuario (antes era una tarea técnica de código), cambiamos términos vagos como "rápido" por métricas comprobables ("en menos de 5 s", "máximo 3 pantallas" y "10 s" en HU1, HU4 y HU7), separamos el monto personalizado en HU8 para reducir el tamaño de HU2, y dejamos HU10 en "No esta vez" porque no se puede estimar ni probar sin hardware NFC real.
