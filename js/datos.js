/* Guardar y leer datos en el navegador (localStorage), sin servidor.
   Centraliza el estado de la operación y el saldo simulado de la tarjeta (HU3). */
const Datos = (function () {
  const PREFIJO = 'quiosco-ecovia:';
  const SALDO_POR_DEFECTO = 0.5;

  function leer(clave, porDefecto) {
    try {
      const texto = localStorage.getItem(PREFIJO + clave);
      return texto === null ? porDefecto : JSON.parse(texto);
    } catch (error) {
      return porDefecto;
    }
  }

  function guardar(clave, valor) {
    try {
      localStorage.setItem(PREFIJO + clave, JSON.stringify(valor));
    } catch (error) {
      // Si el almacenamiento está restringido, el flujo sigue funcionando en memoria.
    }
  }

  function borrar(clave) {
    try {
      localStorage.removeItem(PREFIJO + clave);
    } catch (error) {
      // Sin acción.
    }
  }

  function operacionVacia() {
    return {
      metodo: null,
      montoRecarga: 0,
      boletosNormal: 0,
      boletosReducida: 0,
      tarjetaLeida: false
    };
  }

  function obtenerSaldoTarjeta() {
    const valor = leer('saldoTarjeta', SALDO_POR_DEFECTO);
    return Number.isFinite(Number(valor)) ? Number(valor) : SALDO_POR_DEFECTO;
  }

  function guardarSaldoTarjeta(nuevoSaldo) {
    const redondeado = Math.round(Number(nuevoSaldo) * 100) / 100;
    guardar('saldoTarjeta', redondeado);
    return redondeado;
  }

  function obtenerOperacion() {
    const guardada = leer('operacionActual', null);
    return Object.assign(operacionVacia(), guardada || {});
  }

  function guardarOperacion(op) {
    guardar('operacionActual', op);
  }

  function limpiarOperacion() {
    const vacia = operacionVacia();
    guardar('operacionActual', vacia);
    return vacia;
  }

  function registrarTransaccion(resumen) {
    guardar('ultimaTransaccion', resumen);
    const historial = leer('historialPagos', []);
    historial.unshift(resumen);
    guardar('historialPagos', historial.slice(0, 20));
  }

  return {
    leer,
    guardar,
    borrar,
    obtenerSaldoTarjeta,
    guardarSaldoTarjeta,
    obtenerOperacion,
    guardarOperacion,
    limpiarOperacion,
    registrarTransaccion
  };
})();
