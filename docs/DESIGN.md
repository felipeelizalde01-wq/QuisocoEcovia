---
version: alpha
name: Quiosco de Autoatención y Recarga Ecovía
description: Clara, rápida y guiada paso a paso, pensada para pasajeros en hora pico y usuarios ocasionales en un quiosco táctil de transporte público.
colors:
  primary: "#0055b8"
  on-primary: "#ffffff"
  surface: "#ffffff"
  surface-alt: "#f5f7fa"
  on-surface: "#102c48"
  on-surface-muted: "#545454"
  line: "#ced7df"
  success: "#166534"
  error: "#b91c1c"
  focus: "#0055b8"
  frame: "#102c48"
  backdrop: "#0f2944"
typography:
  title:
    fontFamily: Inter
    fontSize: 28px
    fontWeight: 700
    lineHeight: 1.25
  body:
    fontFamily: Inter
    fontSize: 18px
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: 700
    lineHeight: 1.3
rounded:
  sm: 6px
  md: 10px
  frame: 44px
spacing:
  xs: 4px
  sm: 8px
  md: 16px
  lg: 24px
  xl: 32px
  touch-target: 48px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    height: 48px
  card:
    backgroundColor: "{colors.surface}"
    textColor: "{colors.on-surface}"
    rounded: "{rounded.md}"
    padding: 20px
  phone-frame:
    backgroundColor: "{colors.backdrop}"
    borderColor: "{colors.frame}"
    rounded: "{rounded.frame}"
    width: 390px
    height: 844px
    border: 12px
---

# DESIGN.md

Sistema visual de la app **Quiosco de Autoatención y Recarga Ecovía**, en el formato [DESIGN.md](https://github.com/google-labs-code/design.md). Los valores del encabezado salen directamente del prototipo de Figma (`docs/figma/`) y deben coincidir con `css/tokens.css`.

## Overview

Interfaz de quiosco táctil institucional (Ecovía — *Viaja Fácil*), limpia, luminosa y de alto contraste. Debe sentirse **rápida y directa** para usuarios frecuentes con prisa (como Mateo Andrade) y **clara, predecible y segura** para usuarios ocasionales o adultos mayores (como Rosaura Gómez).

## Colors

Paleta extraída del prototipo de Figma (todos los pares texto/fondo cumplen contraste WCAG AA ≥ 4,5:1):

- **Primary (`#0055b8`):** marca `ECOVÍA`, paso activo del stepper, botones de acción principal (`Siguiente`, `Confirmar pago`, `Finalizar`, `No, continuar`), botones `+`/`−` activos, botón de monto seleccionado y tarjeta azul de `Resumen` / `TOTAL A PAGAR`.
- **On-primary (`#ffffff`):** texto e íconos sobre fondo azul primario (contraste 7,3:1).
- **Surface (`#ffffff`):** barra superior, barra inferior, tarjetas de opción, botones de monto sin seleccionar y tarjetas de modales.
- **Surface-alt (`#f5f7fa`):** fondo general del lienzo del quiosco.
- **Acento suave / Informativo (`#eaf2fc`):** franja del lector de tarjetas en Paso 1, barra "Leyendo tarjeta...", y caja de subtotal en Paso 2 (texto en `#102c48` o `#0055b8`).
- **Selección de método (`#93c7ff`):** relleno celeste de la tarjeta elegida en Paso 1 con borde `#0055b8` y texto `#102c48`.
- **On-surface (`#102c48`):** títulos principales (`Paso 1`, `Paso 2`, `Paso 3`, `¡Pago exitoso!`), valores monetarios y etiquetas principales (contraste 14,5:1 sobre blanco).
- **On-surface-muted (`#545454`):** subtítulos, ayudas y etiquetas secundarias (contraste 7,7:1 sobre blanco).
- **Line (`#ced7df`):** bordes de tarjetas, campos y botones secundarios; botones deshabilitados usan fondo `#e4e9ef`.
- **Success (`#166534` sobre `#eaf6ee`):** confirmación de tarjeta leída (`Tarjeta ****4521 leída`), insignia `Esta máquina entrega vuelto en efectivo` e indicador `Retire su tarjeta/boletos aquí`.
- **Error / Cancelar (`#b91c1c` sobre `#fff2f2`):** botón rojo `× Cancelar`, `Sí, cancelar`, y mensajes de error de validación (por ejemplo, `El monto máximo de recarga es $100.00`).
- **Backdrop (`#0f2944`):** fondo oscuro de los modales de cancelación e inactividad.

## Typography

- **Familia:** `Inter` (cargada desde Google Fonts en `index.html`, con respaldo `system-ui, Arial, sans-serif`).
- **Títulos de pantalla (`28px`, bold 700, interlineado 1.25):** `Paso 1: ¿Qué deseas hacer?`, `¡Pago exitoso!`.
- **Montos destacados (`36px–48px`, bold 700):** `TOTAL A PAGAR` (`$0.35`, `$2.00`).
- **Cuerpo y subtítulos (`16px–18px`, regular 400, interlineado 1.5):** instrucciones y descripciones.
- **Botones y etiquetas (`16px`, bold 700):** texto de botones táctiles, montos de cuadrícula y stepper.

## Layout

**Vista:** `todas`

La aplicación simula una pantalla de **quiosco táctil horizontal (16:9)** de autoatención, por lo que **NO** usa `data-vista="celular"`.

- **En computador / quiosco (≥ 768 px):** estructura de tres bandas horizontales (barra superior fija con logo, stepper 1–2–3 y `? Ayuda`; contenido central en cuadrícula de 2 columnas en Paso 1 y Paso 2, o tarjeta resumen de 2 paneles en Paso 3; barra inferior fija con `← Atrás` a la izquierda, `× Cancelar` siempre centrado y `Siguiente →` a la derecha).
- **En celular (390 px de ancho):** el mismo flujo se adapta a una sola columna apilada manteniendo botones táctiles de al menos 48 px de alto, barra superior compacta y botones de acción accesibles en la parte inferior sin desbordamiento horizontal.

## Components

- **Barra superior (`header`):** logo `ECOVÍA / VIAJA FÁCIL`, stepper horizontal de 3 pasos (pendiente gris, activo azul `#0055b8`, completado con visto) y botón outlined `? Ayuda`.
- **Tarjetas de selección (Paso 1):** 2 tarjetas grandes con ícono lineal azul, título, descripción y flecha circular; estado normal (blanco con borde azul), estado seleccionado (relleno celeste `#93c7ff` y borde `#0055b8`).
- **Cuadrícula de montos (Paso 2 Recarga):** 2×2 botones iguales (`$2`, `$5`, `$10`, `$20`), estado normal blanco y estado seleccionado azul `#0055b8` con texto blanco y visto; debajo, panel izquierdo de monto personalizado y teclado numérico 3×4 sin punto decimal.
- **Selector de boletos (Paso 2 Boletos):** filas con tarifa, precio unitario, botones táctiles `−` y `+` y subtotal, acompañadas por la tarjeta azul `Resumen`.
- **Barra de navegación inferior (`footer`):** `← Atrás` (oculto en Paso 1, gris suave `#e4e9ef` en Pasos 2 y 3), `× Cancelar` (siempre centrado en rosa suave `#fff2f2` con borde y texto `#b91c1c`) y `Siguiente →` (gris deshabilitado hasta completar selección; azul `#0055b8` activo).
- **Modales:** tarjeta blanca centrada sobre fondo `#0f2944`, ícono circular superior, pregunta clara y dos botones (`No, continuar` en azul primario y `Sí, cancelar` en rojo suave).

## Do's and Don'ts

- **Sí:** un solo botón principal azul por pantalla (`Siguiente →`, `Confirmar pago` o `Finalizar`).
- **Sí:** mantener `× Cancelar` siempre en el centro inferior (memoria espacial) y no mostrar `Atrás` en el Paso 1.
- **Sí:** objetivos táctiles de 48 px o más y letra de 16 px o más (más modo de accesibilidad cognitiva W3C COGA con texto ampliado / lectura fácil).
- **No:** comunicar estados solo con color (acompañar siempre con ícono y texto claro).
- **No:** usar punto decimal en el teclado de monto personalizado ni agregar pestañas duplicadas en el Paso 2.
