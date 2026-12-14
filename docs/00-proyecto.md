# 00. El proyecto

## Nombre de la aplicación

Quiosco de Autoatención y Recarga Ecovía (Rediseño del Portal de Pago de la Ecovía de Quito)

## El problema

Actualmente, las máquinas dispensadoras y de recarga de tickets en la Ecovía de Quito actúan como "Puertas de Norman": su diseño físico y digital transmite señales confusas sobre cómo operar el sistema (términos técnicos como "QR Sencillo", falta de guía visual hacia el lector de tarjetas y botones de cancelación inconsistentes), generando brechas de ejecución y evaluación que derivan en pagos fallidos, frustración y largas filas en las estaciones. Nuestra propuesta es una interfaz táctil minimalista para quiosco público estructurada en un flujo lineal de 3 pasos lógicos: **1) Elegir Método → 2) Elegir Monto/Boletos → 3) Pagar**.

## La interfaz original

- **Qué es:** Máquinas dispensadoras y de recarga de primera generación / taquillas del Sistema Integrado de Transporte Metropolitano de Quito (Ecovía / Trolebús, evaluadas en estaciones como Río Coca; no tienen sitio web público, son terminales físicas en paradas).
- **Tarea principal que evaluamos:** Tres tareas centrales medidas en el Progreso 2: **T1** (Comprar boleto único con tarifa normal de $0.35), **T2** (Recargar $20 en tarjeta) y **T3** (Cancelar operación desde el Paso 3).
- **Captura:** No se incluyó fotografía de la máquina física original en el paquete de Figma (las 15 capturas del prototipo rediseñado están en `docs/figma/`). *(Si el equipo toma o agrega una foto de la máquina física, guardarla en `docs/figma/original.png` y enlazarla aquí).*

## Qué significa "funcionando" en este proyecto

Los cinco puntos del Progreso 3 (no se cambian):

1. Se abre desde una URL pública en el computador del laboratorio y en un celular (si la app es solo de teléfono, en el computador se ve dentro del marco de celular: `docs/DESIGN.md`, Layout).
2. Las tareas de prueba del P2 se completan de principio a fin con datos que se guardan (`localStorage`).
3. Cada cambio respecto a la interfaz original responde a un hallazgo del P1 o a un dato del P2.
4. Tiene un modo o ajustes de accesibilidad cognitiva (lectura fácil, pasos cortos, texto más grande), según W3C COGA.
5. Repositorio con el código y declaración de cómo usaron la IA (`docs/06-ia.md`).

## Fuera de alcance

- Conexión a un lector NFC físico real, validador de efectivo físico y pasarela bancaria real del Municipio (HU10, marcada como *No esta vez* en el backlog): la lectura de tarjeta, el saldo y el cobro se simulan localmente usando `localStorage`.
- Inicio de sesión de usuarios, base de datos externa y procesamiento de pagos reales.
