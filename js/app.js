/* Lógica principal y navegación del Quiosco de Autoatención y Recarga Ecovía.
   Cada pantalla es una <section data-pantalla="nombre"> en index.html. */

const Quiosco = (function () {
  // Estado en memoria para la sesión actual (HU1).
  const estado = {
    metodo: null
  };

  function pantallas() {
    return Array.from(document.querySelectorAll('section[data-pantalla]'));
  }

  function pantallaDeLaUrl() {
    const nombre = location.hash.replace(/^#\/?/, '');
    const existe = pantallas().some(function (s) {
      return s.dataset.pantalla === nombre;
    });
    return existe ? nombre : pantallas()[0].dataset.pantalla;
  }

  function irA(nombre) {
    if (location.hash === '#/' + nombre) {
      mostrar(nombre);
    } else {
      location.hash = '#/' + nombre;
    }
  }

  // Actualiza el indicador superior de pasos (1, 2, 3) y la barra inferior según la pantalla.
  function actualizarBarras(pantalla) {
    const listaPasos = document.getElementById('indicador-pasos');
    const barraInferior = document.getElementById('barra-inferior');
    const btnAtras = document.getElementById('btn-atras');
    const btnSiguiente = document.getElementById('btn-siguiente');
    const mapaPasos = { inicio: 1, recarga: 2, boletos: 2, pago: 3 };
    const pasoActual = mapaPasos[pantalla] || 0;

    if (listaPasos) {
      listaPasos.hidden = pasoActual === 0;
      listaPasos.querySelectorAll('.paso-item').forEach(function (item) {
        const num = Number(item.dataset.paso);
        item.classList.toggle('activo', num === pasoActual);
        item.classList.toggle('completado', pasoActual > 0 && num < pasoActual);
        const circulo = item.querySelector('.paso-circulo');
        if (circulo) {
          circulo.textContent = pasoActual > 0 && num < pasoActual ? '✓' : String(num);
        }
      });
    }

    if (barraInferior) {
      barraInferior.hidden = pasoActual === 0;
    }

    // HU1: En Paso 1 no se muestra el botón "Atrás" (dato de entrevista E3).
    if (btnAtras) {
      btnAtras.hidden = pantalla === 'inicio';
    }

    if (btnSiguiente) {
      btnSiguiente.hidden = pantalla === 'pago';
      if (pantalla === 'inicio') {
        btnSiguiente.disabled = !estado.metodo;
      }
    }

    actualizarTextoAyuda(pantalla);
  }

  function actualizarTextoAyuda(pantalla) {
    const texto = document.getElementById('texto-ayuda');
    if (!texto) return;
    const mensajes = {
      inicio: 'Paso 1: toca "Recargar tarjeta" o "Comprar boleto único" y luego presiona "Siguiente". El lector de tarjetas está debajo de la pantalla.'
    };
    texto.textContent = mensajes[pantalla] || mensajes.inicio;
  }

  function actualizarPaso1() {
    document.querySelectorAll('.tarjeta-metodo').forEach(function (btn) {
      const elegida = btn.dataset.metodo === estado.metodo;
      btn.classList.toggle('seleccionada', elegida);
      btn.setAttribute('aria-pressed', elegida ? 'true' : 'false');
    });
    const btnSiguiente = document.getElementById('btn-siguiente');
    if (btnSiguiente && pantallaDeLaUrl() === 'inicio') {
      btnSiguiente.disabled = !estado.metodo;
    }
  }

  function mostrar(nombre) {
    pantallas().forEach(function (s) {
      s.classList.toggle('activa', s.dataset.pantalla === nombre);
    });
    actualizarBarras(nombre);
    if (nombre === 'inicio') {
      actualizarPaso1();
    }
    const titulo = document.querySelector('section[data-pantalla="' + nombre + '"] h2');
    if (titulo) {
      titulo.tabIndex = -1;
      titulo.focus();
    }
    window.scrollTo(0, 0);
  }

  // Modo de accesibilidad cognitiva (W3C COGA): texto más grande guardado en localStorage.
  function aplicarAccesibilidad() {
    const grande = Datos.leer('textoGrande', false);
    document.documentElement.dataset.textoGrande = grande ? 'si' : 'no';
    const btn = document.getElementById('btn-texto-grande');
    if (btn) {
      btn.setAttribute('aria-pressed', grande ? 'true' : 'false');
    }
  }

  function inicializarEventos() {
    document.querySelectorAll('.tarjeta-metodo').forEach(function (btn) {
      btn.addEventListener('click', function () {
        estado.metodo = btn.dataset.metodo;
        actualizarPaso1();
      });
    });

    const btnCancelar = document.getElementById('btn-cancelar');
    if (btnCancelar) {
      btnCancelar.addEventListener('click', function () {
        estado.metodo = null;
        actualizarPaso1();
        irA('inicio');
      });
    }

    const btnTextoGrande = document.getElementById('btn-texto-grande');
    if (btnTextoGrande) {
      btnTextoGrande.addEventListener('click', function () {
        const nuevoValor = !Datos.leer('textoGrande', false);
        Datos.guardar('textoGrande', nuevoValor);
        aplicarAccesibilidad();
      });
    }

    const btnAyuda = document.getElementById('btn-ayuda');
    const panelAyuda = document.getElementById('panel-ayuda');
    const btnCerrarAyuda = document.getElementById('btn-cerrar-ayuda');
    if (btnAyuda && panelAyuda) {
      btnAyuda.addEventListener('click', function () {
        const abierto = !panelAyuda.hidden;
        panelAyuda.hidden = abierto;
        btnAyuda.setAttribute('aria-expanded', abierto ? 'false' : 'true');
      });
    }
    if (btnCerrarAyuda && panelAyuda && btnAyuda) {
      btnCerrarAyuda.addEventListener('click', function () {
        panelAyuda.hidden = true;
        btnAyuda.setAttribute('aria-expanded', 'false');
        btnAyuda.focus();
      });
    }
  }

  window.addEventListener('hashchange', function () {
    mostrar(pantallaDeLaUrl());
  });

  document.addEventListener('DOMContentLoaded', function () {
    aplicarAccesibilidad();
    inicializarEventos();
    mostrar(pantallaDeLaUrl());
  });

  return { irA, estado };
})();
