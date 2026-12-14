/* Lógica principal y navegación del Quiosco de Autoatención y Recarga Ecovía.
   Cada pantalla es una <section data-pantalla="nombre"> en index.html.
   El estado y el saldo simulado se guardan en localStorage a través de js/datos.js (HU3). */

const Quiosco = (function () {
  const PRECIO_NORMAL = 0.35;
  const PRECIO_REDUCIDA = 0.17;
  let temporizadorLectura = null;
  let temporizadorProceso = null;

  // Cargamos la operación guardada para que sobreviva entre pantallas y recargas (HU3).
  let estado = Datos.obtenerOperacion();

  function formatearDinero(valor) {
    return '$' + Number(valor || 0).toFixed(2);
  }

  function guardarEstado() {
    Datos.guardarOperacion(estado);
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
      } else if (pantalla === 'boletos') {
        btnSiguiente.disabled = totalCantidadBoletos() <= 0;
      }
    }

    actualizarTextoAyuda(pantalla);
  }

  function actualizarTextoAyuda(pantalla) {
    const texto = document.getElementById('texto-ayuda');
    if (!texto) return;
    const mensajes = {
      inicio: 'Paso 1: toca "Recargar tarjeta" o "Comprar boleto único" y luego presiona "Siguiente". El lector de tarjetas está debajo de la pantalla.',
      recarga: 'Paso 2: espera a que la tarjeta sea leída, elige un monto ($2, $5, $10 o $20) y toca "Siguiente".',
      boletos: 'Paso 2: usa los botones − y + para elegir cuántos boletos necesitas y luego presiona "Siguiente".',
      pago: 'Paso 3: revisa el resumen y el total a pagar; si todo está correcto, toca "Confirmar pago".',
      procesando: 'Espera unos segundos mientras se procesa el pago.',
      exito: 'El pago se completó. Presiona "Finalizar" para volver al inicio.'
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
      guardarEstado();
      if (bannerLeyendo) bannerLeyendo.hidden = true;
      if (bannerLeida) bannerLeida.hidden = false;
      botonesMonto.forEach(function (b) { b.disabled = false; });
      actualizarPaso2Recarga();
    }, 900);
  }

  function actualizarPaso2Recarga() {
    const saldo = Datos.obtenerSaldoTarjeta();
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

  function totalCantidadBoletos() {
    return Number(estado.boletosNormal || 0) + Number(estado.boletosReducida || 0);
  }

  function calcularTotalBoletos() {
    const normal = Number(estado.boletosNormal || 0);
    const reducida = Number(estado.boletosReducida || 0);
    return Math.round((normal * PRECIO_NORMAL + reducida * PRECIO_REDUCIDA) * 100) / 100;
  }

  // HU4: Actualiza cantidades, subtotales y resumen azul en Paso 2 Boletos.
  function actualizarPaso2Boletos() {
    const normal = Number(estado.boletosNormal || 0);
    const reducida = Number(estado.boletosReducida || 0);
    const totalBoletos = totalCantidadBoletos();
    const totalDinero = calcularTotalBoletos();

    const cantNormalEl = document.getElementById('cantidad-normal');
    const cantReducidaEl = document.getElementById('cantidad-reducida');
    const subNormalEl = document.getElementById('subtotal-normal');
    const subReducidaEl = document.getElementById('subtotal-reducida');
    const btnMenosNormal = document.getElementById('btn-menos-normal');
    const btnMenosReducida = document.getElementById('btn-menos-reducida');
    const resBoletos = document.getElementById('resumen-total-boletos');
    const resDinero = document.getElementById('resumen-total-dinero');
    const resVacio = document.getElementById('resumen-vacio');
    const textoNota = document.getElementById('texto-nota-boletos');

    if (cantNormalEl) cantNormalEl.textContent = String(normal);
    if (cantReducidaEl) cantReducidaEl.textContent = String(reducida);
    if (subNormalEl) subNormalEl.textContent = formatearDinero(normal * PRECIO_NORMAL);
    if (subReducidaEl) subReducidaEl.textContent = formatearDinero(reducida * PRECIO_REDUCIDA);
    if (btnMenosNormal) btnMenosNormal.disabled = normal <= 0;
    if (btnMenosReducida) btnMenosReducida.disabled = reducida <= 0;
    if (resBoletos) resBoletos.textContent = String(totalBoletos);
    if (resDinero) resDinero.textContent = formatearDinero(totalDinero);
    if (resVacio) resVacio.hidden = totalBoletos > 0;
    if (textoNota) {
      textoNota.textContent = totalBoletos > 0
        ? 'Revisa tu selección y presiona Siguiente para continuar.'
        : 'Selecciona al menos un boleto para continuar.';
    }

    const btnSiguiente = document.getElementById('btn-siguiente');
    if (btnSiguiente && pantallaDeLaUrl() === 'boletos') {
      btnSiguiente.disabled = totalBoletos <= 0;
    }
  }

  function actualizarPaso3Pago() {
    // Si alguien llega a #/pago sin selección guardada, lo regresamos al inicio.
    const sinRecarga = estado.metodo === 'recarga' && estado.montoRecarga <= 0;
    const sinBoletos = estado.metodo === 'boleto' && totalCantidadBoletos() <= 0;
    if (!estado.metodo || sinRecarga || sinBoletos) {
      irA('inicio');
      return;
    }

    const titulo = document.getElementById('titulo-pago');
    const subtitulo = document.getElementById('subtitulo-pago');
    const detalle = document.getElementById('pago-detalle');
    const totalValor = document.getElementById('pago-total-valor');
    const totalDesc = document.getElementById('pago-total-desc');

    if (estado.metodo === 'recarga') {
      const saldoInicial = Datos.obtenerSaldoTarjeta();
      const monto = Number(estado.montoRecarga);
      const saldoDespues = saldoInicial + monto;

      if (titulo) titulo.textContent = 'Paso 3: Confirma y paga tu recarga';
      if (subtitulo) subtitulo.textContent = 'Revisa el monto antes de realizar el pago.';
      if (detalle) {
        detalle.innerHTML =
          '<p class="etiqueta-total">Recargar tarjeta</p>' +
          '<p class="tarjeta-metodo-titulo" style="color: var(--color-on-primary);">Tarjeta ****4521</p>' +
          '<div class="pago-fila"><span>Saldo inicial</span><strong>' + formatearDinero(saldoInicial) + '</strong></div>' +
          '<div class="pago-fila"><span>Saldo después de recargar</span><strong>' + formatearDinero(saldoDespues) + '</strong></div>';
      }
      if (totalValor) totalValor.textContent = formatearDinero(monto);
      if (totalDesc) totalDesc.textContent = 'Monto de recarga';
    } else if (estado.metodo === 'boleto') {
      const normal = Number(estado.boletosNormal || 0);
      const reducida = Number(estado.boletosReducida || 0);
      const totalBoletos = totalCantidadBoletos();
      const total = calcularTotalBoletos();
      const etiquetaCantidad = totalBoletos === 1 ? '1 boleto' : totalBoletos + ' boletos';
      let filas = '<p class="etiqueta-total">Comprar boleto único</p>';

      if (normal > 0) {
        filas += '<div class="pago-fila"><span>' + normal + ' × Tarifa Normal ($0.35 c/u)</span><strong>' + formatearDinero(normal * PRECIO_NORMAL) + '</strong></div>';
      }
      if (reducida > 0) {
        filas += '<div class="pago-fila"><span>' + reducida + ' × Tarifa Reducida ($0.17 c/u)</span><strong>' + formatearDinero(reducida * PRECIO_REDUCIDA) + '</strong></div>';
      }
      filas += '<div class="pago-fila"><span>Total de boletos</span><strong>' + etiquetaCantidad + '</strong></div>';

      if (titulo) titulo.textContent = 'Paso 3: Confirma y paga tus boletos';
      if (subtitulo) subtitulo.textContent = 'Revisa las cantidades y las tarifas antes de realizar el pago.';
      if (detalle) detalle.innerHTML = filas;
      if (totalValor) totalValor.textContent = formatearDinero(total);
      if (totalDesc) totalDesc.textContent = etiquetaCantidad + ' · Viaje individual';
    }
  }

  function confirmarPago() {
    if (temporizadorProceso) {
      clearTimeout(temporizadorProceso);
      temporizadorProceso = null;
    }

    let resumen = null;
    if (estado.metodo === 'recarga') {
      const saldoAnterior = Datos.obtenerSaldoTarjeta();
      const monto = Number(estado.montoRecarga);
      const nuevoSaldo = Datos.guardarSaldoTarjeta(saldoAnterior + monto);
      resumen = {
        metodo: 'recarga',
        total: monto,
        saldoAnterior: saldoAnterior,
        saldoNuevo: nuevoSaldo,
        fecha: new Date().toISOString()
      };
    } else if (estado.metodo === 'boleto') {
      const total = calcularTotalBoletos();
      const cantidad = Number(estado.boletosNormal || 0) + Number(estado.boletosReducida || 0);
      resumen = {
        metodo: 'boleto',
        total: total,
        cantidad: cantidad,
        boletosNormal: Number(estado.boletosNormal || 0),
        boletosReducida: Number(estado.boletosReducida || 0),
        fecha: new Date().toISOString()
      };
    }

    if (!resumen) {
      irA('inicio');
      return;
    }

    Datos.registrarTransaccion(resumen);
    estado = Datos.limpiarOperacion();
    irA('procesando');

    temporizadorProceso = setTimeout(function () {
      irA('exito');
    }, 800);
  }

  function actualizarExito() {
    const ultima = Datos.leer('ultimaTransaccion', null);
    const subtitulo = document.getElementById('subtitulo-exito');
    const resumenEl = document.getElementById('resumen-exito');

    if (!ultima) {
      if (subtitulo) subtitulo.textContent = 'Tu operación se completó correctamente.';
      if (resumenEl) resumenEl.textContent = 'Saldo actual en tarjeta ****4521: ' + formatearDinero(Datos.obtenerSaldoTarjeta());
      return;
    }

    if (ultima.metodo === 'recarga') {
      if (subtitulo) subtitulo.textContent = 'Tu tarjeta fue recargada. Retírala del lector.';
      if (resumenEl) {
        resumenEl.textContent = 'Recarga: ' + formatearDinero(ultima.total) +
          ' · Nuevo saldo en tarjeta ****4521: ' + formatearDinero(ultima.saldoNuevo);
      }
    } else {
      if (subtitulo) subtitulo.textContent = 'Tus boletos están listos.';
      if (resumenEl) {
        const etiqueta = ultima.cantidad === 1 ? '1 boleto' : ultima.cantidad + ' boletos';
        resumenEl.textContent = etiqueta + ' · Total pagado: ' + formatearDinero(ultima.total);
      }
    }
  }

  function reiniciarOperacion() {
    if (temporizadorLectura) {
      clearTimeout(temporizadorLectura);
      temporizadorLectura = null;
    }
    if (temporizadorProceso) {
      clearTimeout(temporizadorProceso);
      temporizadorProceso = null;
    }
    estado = Datos.limpiarOperacion();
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
    } else if (nombre === 'boletos') {
      actualizarPaso2Boletos();
    } else if (nombre === 'pago') {
      actualizarPaso3Pago();
    } else if (nombre === 'exito') {
      actualizarExito();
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
        guardarEstado();
        actualizarPaso1();
      });
    });

    document.querySelectorAll('.boton-monto').forEach(function (btn) {
      btn.addEventListener('click', function () {
        if (!estado.tarjetaLeida) return;
        estado.montoRecarga = Number(btn.dataset.monto);
        guardarEstado();
        actualizarPaso2Recarga();
      });
    });

    document.querySelectorAll('.boton-cantidad').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const tarifa = btn.dataset.tarifa;
        const delta = Number(btn.dataset.delta);
        const clave = tarifa === 'normal' ? 'boletosNormal' : 'boletosReducida';
        const siguiente = Math.max(0, Math.min(10, Number(estado[clave] || 0) + delta));
        estado[clave] = siguiente;
        guardarEstado();
        actualizarPaso2Boletos();
      });
    });

    const btnSiguiente = document.getElementById('btn-siguiente');
    if (btnSiguiente) {
      btnSiguiente.addEventListener('click', function () {
        const actual = pantallaDeLaUrl();
        if (actual === 'inicio' && estado.metodo === 'recarga') {
          irA('recarga');
        } else if (actual === 'inicio' && estado.metodo === 'boleto') {
          irA('boletos');
        } else if (actual === 'recarga' && estado.montoRecarga > 0) {
          irA('pago');
        } else if (actual === 'boletos' && totalCantidadBoletos() > 0) {
          irA('pago');
        }
      });
    }

    const btnAtras = document.getElementById('btn-atras');
    if (btnAtras) {
      btnAtras.addEventListener('click', function () {
        const actual = pantallaDeLaUrl();
        if (actual === 'recarga' || actual === 'boletos') {
          irA('inicio');
        } else if (actual === 'pago') {
          irA(estado.metodo === 'boleto' ? 'boletos' : 'recarga');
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

    const btnConfirmar = document.getElementById('btn-confirmar-pago');
    if (btnConfirmar) {
      btnConfirmar.addEventListener('click', confirmarPago);
    }

    const btnFinalizar = document.getElementById('btn-finalizar');
    if (btnFinalizar) {
      btnFinalizar.addEventListener('click', function () {
        reiniciarOperacion();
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

  return { irA };
})();
