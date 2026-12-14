# 01. Persona y hallazgos del Progreso 1

## Persona 1 (Usuario frecuente apurado)

| Campo | Contenido |
|---|---|
| Nombre y edad | Mateo Andrade (20 años) |
| Ocupación y contexto | Estudiante universitario de ingeniería; reside en el norte de Quito y utiliza la Ecovía todos los días en horas pico (ej. 07:00 AM, alto ruido ambiental, aglomeración, cargando mochila y operando con una sola mano). |
| Objetivo con la interfaz | Recargar saldo en su tarjeta de transporte en menos de 30 segundos para no perder la unidad articulada que está llegando al andén. |
| Frustraciones | Pantallas con menús lentos, exceso de texto, tener que digitar montos manualmente o no recibir confirmación inmediata de que su saldo fue acreditado (brecha de evaluación). |
| Dispositivo y habilidades | Alta familiaridad tecnológica; aplica *Satisficing* (escanea la pantalla velozmente sin leer instrucciones y presiona el primer botón grande que parece resolver su tarea). |
| De dónde sale | Entrevistas contextuales del Progreso 1 (Bloque A: usuarios frecuentes y estudiantes universitarios en parada Río Coca) y validación con usuario frecuente en Línea Base del P2 (`n = 2`, Javier). |

## Persona 2 (Usuaria ocasional / baja destreza digital)

| Campo | Contenido |
|---|---|
| Nombre y edad | Rosaura Gómez (62 años) |
| Ocupación y contexto | Comerciante jubilada; reside en el centro-norte de Quito y utiliza la Ecovía de forma ocasional (1 o 2 veces por semana, parada a media mañana) para citas médicas o compras. |
| Objetivo con la interfaz | Comprar un boleto único pagando en efectivo de manera segura, entendiendo claramente dónde insertar sus monedas y cómo confirmar su ticket. |
| Frustraciones | Interfaces saturadas de opciones técnicas ("Puertas de Norman" como "QR Sencillo"), letras pequeñas, temor a equivocarse de botón o a que la máquina retenga su dinero mientras la fila de atrás la presiona. |
| Dispositivo y habilidades | Poca familiaridad con quioscos táctiles modernos; lee detenidamente cada etiqueta antes de tocar y necesita retroalimentación visual evidente y botones en ubicación fija. |
| De dónde sale | Entrevistas contextuales del Progreso 1 (Bloque B: usuarios ocasionales / adultos mayores sin Cuenta Ciudad) y validación con usuaria ocasional en Línea Base del P2 (`n = 2`, Elena). |

## Escenario

**Escenario 1 (Hora pico — Mateo):** Son las 07:00 AM en la estación Río Coca y el bus articulado ya se acerca. Mateo llega con su mochila y necesita recargar saldo en su tarjeta con una sola mano. Al acercarse al quiosco, ve de inmediato la opción "Recargar tarjeta" y la flecha hacia el lector inferior; apoya su tarjeta, ve la confirmación "Tarjeta ****4521 leída" con su saldo actual, toca un monto rápido en la cuadrícula ($2, $5, $10 o $20), confirma el pago en el Paso 3 y retira su tarjeta al ver "¡Pago exitoso!", completando el trámite en segundos sin perder el bus.

**Escenario 2 (Viaje ocasional — Rosaura):** A media mañana, Rosaura necesita comprar un boleto único en efectivo sin usar Tarjeta Ciudad. En el Paso 1 identifica sin términos técnicos la tarjeta grande "Comprar boleto único", en el Paso 2 suma 1 boleto de tarifa reducida o normal viendo el total en grande a la derecha, y en el Paso 3 revisa los pasos numerados con íconos de billetes/monedas y el aviso de que la máquina entrega vuelto; si duda, sabe que el botón rojo "Cancelar" está siempre en el mismo lugar con confirmación antes de abortar.

## Hallazgos de evaluación y usabilidad del Progreso 1 (principios de Nielsen / Norman)

*(Consolidados del análisis de competencia, entrevistas contextuales del P1 y fricciones de la máquina original; en el informe P1 no se asignó puntuación numérica de gravedad 0–4).*

| # | Principio / Heurística | Problema observado (interfaz original y entrevistas P1) | Evidencia / Gravedad |
|---|---|---|---|
| 1 | Visibilidad del estado del sistema (Brecha de ejecución y evaluación) | En la máquina original no es obvio que se debe dejar la tarjeta apoyada en el lector hasta completar el pago; al levantarla rápido, el proceso se cancela sin aviso claro y obliga a repetir desde cero. | Alta (entrevista P1 Bloque A: usuario perdió el bus en estación Río Coca). |
| 2 | Coincidencia entre el sistema y el mundo real | La opción para comprar un pasaje físico se denomina "QR Sencillo", término técnico que usuarios ocasionales y adultos mayores confunden con pagos por celular, obligándolos a pedir ayuda al guardia. | Alta (entrevista P1 Bloque B). |
| 3 | Prevención de errores y claridad en efectivo | La pantalla no resalta en grande el total a pagar ni los medios admitidos (monedas, billetes, tarjeta) ni aclara si entrega vuelto antes de insertar dinero, generando riesgo de perder cambio. | Alta (entrevista P1 Bloque B: usuaria casi ingresa moneda de $0,50 para un boleto de $0,35). |
| 4 | Control y libertad del usuario / Consistencia y estándares | Los botones de "Cancelar" y "Volver" cambian de ubicación o nombre entre pantallas, generando temor a bloquear la máquina y fallos por memoria espacial. | Media-Alta (entrevista P1 Bloque B; confirmado luego en P2 con Javier y E3). |
| 5 | Diseño estético y minimalista | Múltiples submenús administrativos y textos largos impiden el escaneo rápido (*Satisficing*) bajo presión de fila en horas pico. | Media-Alta (análisis de competencia P1 y entrevista Bloque A). |

## Patrones de Tidwell y principios HCI aplicados

- **Visual Framework e Indicador de Progreso (*Progress Indicator*):** barra superior fija con tres pasos conectados (`1. Método → 2. Monto/Boletos → 3. Pagar`) aplicando la Ley de Continuidad de la Gestalt.
- **Center Stage y Titled Sections:** área central amplia con encabezado claro (`Paso 1`, `Paso 2`, `Paso 3`) que concentra toda la atención en la decisión activa.
- **Grid of Equals:** cuadrícula 2×2 de montos predefinidos iguales (`$2`, `$5`, `$10`, `$20`) ordenados de izquierda a derecha, aplicando la Ley de Semejanza para selección instantánea.
- **Jerarquía Visual:** tarjeta azul prominente de `TOTAL A PAGAR` en gran tamaño, acompañada de pasos numerados e íconos de tarjeta, billetes y monedas.
- **Exploración Segura (*Safe Exploration*):** botón rojo `× Cancelar` visible con modal de confirmación (`¿Está seguro que desea cancelar la operación?`) en el Paso 3 para evitar errores irreversibles.
- **Conformismo Cognitivo (*Satisficing*):** etiquetas breves, lenguaje natural ("Comprar boleto único" en lugar de "QR Sencillo") y botones autoexplicativos para escaneo rápido.
- **Nivel de Habilidad (*Skill Level*):** flujo simplificado en 3 pasos (inspirado en *Oyster Card — TfL*) que resuelve tanto la velocidad de usuarios frecuentes como la claridad de usuarios ocasionales.
- **Memoria Espacial:** ubicación fija y consistente de la barra inferior (`← Atrás` a la izquierda cuando aplica, `× Cancelar` siempre en el centro inferior y `Siguiente →` a la derecha).
- **Leyes de la Gestalt:** continuidad en el indicador de pasos, semejanza en la cuadrícula de montos y proximidad en el resumen de pago.
