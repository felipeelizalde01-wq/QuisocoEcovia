# 07. Tecnología

## Qué usamos y por qué

- **Tecnología:** La plantilla del curso — **HTML5, CSS3 y JavaScript (vanilla)** sin frameworks, librerías externas, npm ni paso de build.
- **Almacenamiento de datos:** `localStorage` del navegador a través de `js/datos.js` (para conservar método seleccionado, monto, saldo simulado de la tarjeta y referencias de pago entre pantallas y recargas).
- **Herramienta de IA:** Antigravity y Gemini (declaradas sesión a sesión en `docs/06-ia.md`).
- **Publicación:** **GitHub Pages** desde la rama `main` (`/(root)`).
- **Por qué la elegimos:**
  - *Ventaja:* Funciona directamente abriendo `index.html` o desde GitHub Pages sin instalar dependencias ni configurar compiladores, lo que facilita que los 4 integrantes prueben y revisen cada historia rápidamente en computador y celular.
  - *Limitación:* Al no usar backend ni hardware NFC real, el cobro y el saldo de la tarjeta son simulados en el navegador local (`localStorage`), sin sincronización entre dispositivos distintos.

## Cómo se ejecuta

1. Clonar el repositorio (`git clone https://github.com/felipeelizalde01-wq/QuisocoEcovia.git`) o descargar el ZIP.
2. Abrir `index.html` directamente con doble clic en cualquier navegador moderno (Chrome, Edge, Firefox o Safari), o desde VS Code con la extensión **Live Server** (*Open with Live Server*).
3. No requiere instalación de paquetes ni comandos de compilación.

## Cómo se publica

- **Hosting:** GitHub Pages (`https://felipeelizalde01-wq.github.io/QuisocoEcovia/`).
- **Configuración inicial:** En el repositorio de GitHub ir a **Settings → Pages**, elegir *Source*: **Deploy from a branch**, *Branch*: **main** y carpeta **/(root)**, y guardar (**Save**).
- **Publicación de cambios:** Cada `git commit` y `git push` a la rama `main` actualiza automáticamente el sitio publicado en 1 a 2 minutos.

## Qué tendría que saber otra persona para seguir

- **Pantallas y navegación:** Todas las vistas viven como secciones `<section data-pantalla="nombre">` dentro de `index.html`, controladas mediante rutas hash (`#/nombre`) en `js/app.js`.
- **Datos simulados:** Toda lectura/escritura del estado del flujo (método, monto, saldo de tarjeta simulado y comprobantes) se centraliza en `js/datos.js` usando `localStorage`.
- **Estilos y tokens visuales:** Los colores, tipografías, radios y espaciados se definen como variables CSS en `css/tokens.css` (sincronizadas con `docs/DESIGN.md`) y se aplican en `css/estilos.css`.
- **Reglas del proyecto:** No usar `type="module"` ni `fetch` a archivos locales para mantener compatibilidad al abrir `index.html` con doble clic. Nunca subir claves, tokens ni contraseñas al repositorio.
