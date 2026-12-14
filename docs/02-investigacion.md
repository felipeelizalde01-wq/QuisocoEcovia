# 02. Investigación del Progreso 2

Solo datos propios: los que recogieron ustedes. Todas las cifras provienen de la Línea Base (`n = 2`), la Encuesta de usabilidad (`n = 24`) y las Entrevistas en profundidad con protocolo de pensamiento en voz alta (`E1`, `E2`, `E3`).

## Línea base (semana 7)

### Resumen por tarea (`n = 2`)

| Tarea | Participantes (n) | Éxito (x de n) | Tiempo promedio | Errores | Observación |
|---|---|---|---|---|---|
| T1: Comprar boleto único tarifa normal ($0.35) | 2 | 2 de 2 (1 sin ayuda, 1 con ayuda) | 28 s | 1 | Javier fue directo (14 s, 0 errores, *Satisficing*); Elena tardó 42 s (con ayuda, 1 error) porque no sabía si acercar la tarjeta o tocar la pantalla primero (brecha de ejecución). |
| T2: Recargar $20 | 2 | 2 de 2 | 23 s | 1 | Javier no dudó (11 s, 0 errores, *Grid of Equals*); Elena tardó 35 s (1 error) y buscó un botón extra de confirmación tras seleccionar el monto. |
| T3: Cancelar operación desde el Paso 3 | 2 | 2 de 2 | 20,5 s | 1 | Javier (16 s, 1 error) presionó "Volver" en vez de "Cancelar operación" por ir rápido (fallo en memoria espacial); Elena (25 s, 0 errores) leyó detenidamente el botón rojo por precaución (exploración segura). |

### Detalle por usuario (Línea Base, `n = 2`)

| Usuario | Tarea | Éxito | Tiempo (s) | Errores | Toques | Dónde dudó o se equivocó |
|---|---|---|---|---|---|---|
| Javier (28 años, frecuente) | T1 | Sí | 14 | 0 | 3 | Fue directo al botón, escaneo visual rápido (*Satisficing*). |
| Javier (28 años, frecuente) | T2 | Sí | 11 | 0 | 2 | Ninguna duda, identificó el monto por el patrón *Grid of Equals*. |
| Javier (28 años, frecuente) | T3 | Sí | 16 | 1 | 3 | Presionó "Volver" en vez de "Cancelar operación" por ir rápido (fallo en memoria espacial). |
| Elena (55 años, ocasional) | T1 | Sí, con ayuda | 42 | 1 | 4 | No sabía si acercar la tarjeta o tocar la pantalla primero (Brecha de ejecución). |
| Elena (55 años, ocasional) | T2 | Sí | 35 | 1 | 4 | Buscó un botón extra de confirmación tras seleccionar el monto antes de pasar al pago. |
| Elena (55 años, ocasional) | T3 | Sí | 25 | 0 | 2 | Leyó detenidamente el botón rojo de cancelar para asegurarse de no cometer errores (Exploración segura). |

**SUS de la interfaz original:** No se midió (en su lugar se evaluó Tasa de Finalización, SEQ 1–7 y Satisfacción Likert 1–5 en la encuesta de `n = 24`).

## Encuesta

- **Enlace al formulario:** https://docs.google.com/forms/d/e/1FAIpQLSfR-6ggrwaBY3adu1EFGcCL6gIncVmv3qTvD9b2RcuiF1BHDQ/viewform?usp=sharing&ouid=113997188182674027587
- **Respuestas (n):** 24 participantes.
- **Tasa de finalización (éxito por tarea, `n = 24`):**
  - **T1 (Comprar boleto):** 23 de 24 (96% éxito; 1 fallo, 0 "no estoy seguro").
  - **T2 (Recargar $20):** 23 de 24 (96% éxito; 0 fallos, 1 "no estoy seguro").
  - **T3 (Cancelar operación):** 22 de 24 (92% éxito; 1 fallo, 1 "no estoy seguro") — la mayor variación por inconsistencia visual en el botón Cancelar.
- **Dificultad percibida — SEQ (escala 1 muy difícil a 7 muy fácil, `n = 24`):**
  - **T1 (Comprar boleto):** promedio **5,37 / 7** (83% Fácil 5–7; 17% Neutral 3–4; 0% Difícil 1–2).
  - **T2 (Recargar $20):** promedio **5,29 / 7** — la más baja (71% Fácil 5–7; 29% Neutral 3–4; 0% Difícil 1–2).
  - **T3 (Cancelar operación):** promedio **5,37 / 7** (79% Fácil 5–7; 17% Neutral 3–4; 4% Difícil 1–2).
- **Satisfacción general (Likert 1 a 5 frente a máquinas actuales, `n = 24`):**
  - Promedio general: **3,83 / 5,00** (70,8% favorable: 12,5% Muy satisfecho, 58,3% Satisfecho, 29,2% Neutral, 0% Insatisfecho/Muy insatisfecho).
- **Hallazgos cualitativos de la encuesta (`n = 24`):**
  - El botón "Cancelar" cambiaba de posición en el Paso 3 (fallo de memoria espacial).
  - Confusión en Paso 3 entre "Confirmar y pagar" y cuándo insertar efectivo/tarjeta, y solicitud de aviso sobre el vuelto y diálogo de confirmación al cancelar.
  - El lector de tarjetas inicial pasaba desapercibido.
  - Los montos predefinidos originales comenzaban en $10, por encima del gasto diario real (se pidieron montos menores como $2 y $5).

## Entrevistas (protocolo de pensamiento en voz alta, Progreso 2)

| Id | Perfil (sin nombre) | Tarea que hizo | Hallazgo principal | Evidencia registrada en informes P2 |
|---|---|---|---|---|
| E1 | Participante de entrevista P2 (pensamiento en voz alta) | T1, T2 y cierre de pago | Dudas sobre el orden de pago y aviso de cambio en Paso 3; solicitó contador antes de reinicio automático, señalización hacia la bandeja inferior y código de soporte/reclamos en "¡Pago exitoso!". | Solicitó cuenta regresiva (10 s), flecha a bandeja de retiro y código de reclamos (origina HU6 y HU7). |
| E2 | Participante de entrevista P2 (pensamiento en voz alta) | T2 y navegación general | Confundió botones grises deshabilitados con pantalla bloqueada; pidió montos menores ($2/$5) ordenados sin pestañas repetidas; dudó con el punto decimal en monto personalizado; notó que "Ayuda" desaparecía entre pasos. | Origina indicador "Leyendo tarjeta...", cuadrícula $2/$5/$10/$20 (HU2), teclado sin decimal (HU8) y "Ayuda" fija (HU9). |
| E3 | Participante de entrevista P2 (pensamiento en voz alta) | T1, T3 y pago | Señaló que sobraba el botón "Atrás" en Paso 1; dudó al buscar "Cancelar" por cambio de posición y esperaba un modal de confirmación antes de cancelar; tuvo dudas sobre el orden de pago y el vuelto. | Origina limpieza de Paso 1 (HU1), botón "Cancelar" fijo con confirmación (HU5) e instrucciones numeradas de pago (HU6). |

*(En el Progreso 1 también se recopilaron citas textuales de entrevistas contextuales con usuarios frecuentes y ocasionales, documentadas en `docs/01-persona.md`).*

**Hallazgos repetidos** (aparecieron en más de una fuente):
- **Señalización del lector físico y estado de lectura:** Línea Base (`n = 2`, Elena tardó 42 s y pidió ayuda), Encuesta (`n = 24`, lector pasaba desapercibido) y E2 (confundió botones grises con pantalla bloqueada).
- **Memoria espacial y confirmación de "Cancelar":** Línea Base (`n = 2`, Javier cometió 1 error y Elena tardó 25 s por precaución), Encuesta (`n = 24`, menor éxito en T3 con 92% y solicitud de confirmación) y E3 (dudó al buscar "Cancelar" y esperaba confirmación).
- **Claridad de pago y vuelto en Paso 3:** Encuesta (`n = 24`, satisfacción 3,83/5 y confusión sobre cuándo ingresar efectivo) y entrevistas E1 y E3.
- **Montos rápidos y orden en Paso 2:** Encuesta (`n = 24`, T2 tuvo el menor SEQ 5,29/7 y brecha en montos) y E2 (pidió montos $2/$5, orden sin pestañas repetidas y sin punto decimal).

## Validación de la versión de Figma (si la hicieron)

No se midió todavía tras aplicar las mejoras finales del P2: según el informe *Mejoras de Usabilidad en el Prototipo del Quiosco de Autoservicio para la Ecovía*, la validación comparativa de T1, T2 y T3 (tasa de éxito, tiempo y errores frente a la Línea Base) quedó planificada para el **Sprint 4** sobre la aplicación funcional.
