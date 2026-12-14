/* Lógica principal y navegación del Quiosco de Autoatención y Recarga Ecovía.
   Cada pantalla es una <section data-pantalla="nombre"> en index.html. */

const Quiosco = (function () {
  const SALDO_INICIAL = 0.5;
  let temporizadorLectura = null;

  // Estado de la operación actual en memoria.
  const estado = {
    metodo: null,
    montoRecarga: 0,
    tarjetaLeida: false
  };

  function formatearDinero(valor) {
    return '$' + Number(valor || 0).toFixed(2);
  }

  function obtenerSaldoTarjeta() {
    return Number(Datos.leer('saldoTarjeta', SALDO_INICIAL));
  }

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

    if (btnAtras) {
      btnAtras.hidden = pantalla === 'inicio';
    }

    if (btnSiguiente) {
      btnSiguiente.hidden = pantalla === 'pago';
      if (pantalla === 'inicio') {
        btnSiguiente.disabled = !estado.metodo;
      } else if (pantalla === 'recarga') {
        btnSiguiente.disabled = !estado.tarjetaLeida || estado.montoRecarga <= 0;
      }
    }

    actualizarTextoAyuda(pantalla);
  }

  function actualizarTextoAyuda(pantalla) {
    const texto = document.getElementById('texto-ayuda');
    if (!texto) return;
    const mensajes = {
      inicio: 'Paso 1: toca "Recargar tarjeta" o "Comprar boleto único" y luego presiona "Siguiente". El lector de tarjetas está debajo de la pantalla.',
      recarga: 'Paso 2: espera a que la tarjeta sea leída, elige un monto ($2, $5, $10 o $20) y toca "Siguiente".'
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

  // HU2: Simula la lectura de la tarjeta y habilita los montos $2, $5, $10 y $20.
  function iniciarLecturaTarjeta() {
    if (temporizadorLectura) {
      clearTimeout(temporizadorLectura);
      temporizadorLectura = null;
    }
    const bannerLeyendo = document.getElementById('banner-leyendo');
    const bannerLeida = document.getElementById('banner-leida');
    const botonesMonto = document.querySelectorAll('.boton-monto');

    if (estado.tarjetaLeida) {
      if (bannerLeyendo) bannerLeyendo.hidden = true;
      if (bannerLeida) bannerLeida.hidden = false;
      botonesMonto.forEach(function (b) { b.disabled = false; });
      actualizarPaso2Recarga();
      return;
    }

    if (bannerLeyendo) bannerLeyendo.hidden = false;
    if (bannerLeida) bannerLeida.hidden = true;
    botonesMonto.forEach(function (b) { b.disabled = true; });
    actualizarPaso2Recarga();

    temporizadorLectura = setTimeout(function () {
      estado.tarjetaLeida = true;
      if (bannerLeyendo) bannerLeyendo.hidden = true;
      if (bannerLeida) bannerLeida.hidden = false;
      botonesMonto.forEach(function (b) { b.disabled = false; });
      actualizarPaso2Recarga();
    }, 900);
  }

  function actualizarPaso2Recarga() {
    const saldo = obtenerSaldoTarjeta();
    const textoTarjeta = document.getElementById('texto-tarjeta-leida');
    const textoDespues = document.getElementById('texto-saldo-despues');
    const valorMonto = document.getElementById('valor-monto-recarga');

    if (textoTarjeta) {
      textoTarjeta.textContent = 'Tarjeta ****4521 leída - Saldo: ' + formatearDinero(saldo);
    }
    if (textoDespues) {
      const nuevoSaldo = saldo + Number(estado.montoRecarga || 0);
      textoDespues.textContent = 'Saldo después de recargar: ' + formatearDinero(nuevoSaldo);
    }
    if (valorMonto) {
      valorMonto.textContent = formatearDinero(estado.montoRecarga);
    }

    document.querySelectorAll('.boton-monto').forEach(function (btn) {
      const elegido = Number(btn.dataset.monto) === Number(estado.montoRecarga);
      btn.classList.toggle('seleccionado', elegido);
      btn.setAttribute('aria-pressed', elegido ? 'true' : 'false');
    });

    const btnSiguiente = document.getElementById('btn-siguiente');
    if (btnSiguiente && pantallaDeLaUrl() === 'recarga') {
      btnSiguiente.disabled = !estado.tarjetaLeida || estado.montoRecarga <= 0;
    }
  }

  function reiniciarOperacion() {
    if (temporizadorLectura) {
      clearTimeout(temporizadorLectura);
      temporizadorLectura = null;
    }
    estado.metodo = null;
    estado.montoRecarga = 0;
    estado.tarjetaLeida = false;
  }

  function mostrar(nombre) {
    pantallas().forEach(function (s) {
      s.classList.toggle('activa', s.dataset.pantalla === nombre);
    });
    actualizarBarras(nombre);
    if (nombre === 'inicio') {
      actualizarPaso1();
    } else if (nombre === 'recarga') {
      iniciarLecturaTarjeta();
    }
    const titulo = document.querySelector('section[data-pantalla="' + nombre + '"] h2');
    if (titulo) {
      titulo.tabIndex = -1;
      titulo.focus();
    }
    window.scrollTo(0, 0);
  }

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
        estado.tarjetaLeida = false;
        actualizarPaso1();
      });
    });

    document.querySelectorAll('.boton-monto').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!estado.tarjetaLeida) return;
        estado.montoRecarga = Number(btn.dataset.monto);
        actualizarPaso2Recarga();
      });
    });

    const btnSiguiente = document.getElementById('btn-siguiente');
    if (btnSiguiente) {
      btnSiguiente.addEventListener('click', function () {
        const actual = pantallaDeLaUrl();
        if (actual === 'inicio' && estado.metodo === 'recarga') {
          irA('recarga');
        }
      });
    }

    const btnAtras = document.getElementById('btn-atras');
    if (btnAtras) {
      btnAtras.addEventListener('click', function () {
        const actual = pantallaDeLaUrl();
        if (actual === 'recarga') {
          irA('inicio');
        }
      });
    }

    const btnCancelar = document.getElementById('btn-cancelar');
    if (btnCancelar) {
      btnCancelar.addEventListener('click', function () {
        reiniciarOperacion();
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
