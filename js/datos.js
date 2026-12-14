/* Guardar y leer datos en el navegador (localStorage), sin servidor.
   PREFIJO separa los datos de esta app de otras apps abiertas en el mismo navegador. */
const Datos = (function () {
  const PREFIJO = 'quiosco-ecovia:';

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
      // Si el almacenamiento está lleno o restringido, no bloquea el flujo.
    }
  }

  function borrar(clave) {
    try {
      localStorage.removeItem(PREFIJO + clave);
    } catch (error) {
      // Sin acción.
    }
  }

  return { leer, guardar, borrar };
})();
