import React from 'react';

function Ejercicio2() {
  const precio = 150;
  const cantidad = 3;
  const total = precio * cantidad;

  return (
    <div>
      <h2>Ejercicio 2</h2>
      <p>Precio: ${precio}</p>
      <p>Cantidad: {cantidad}</p>
      <p>Total: ${total}</p>
    </div>
  );
}

export default Ejercicio2;
