import React from 'react';

function Ejercicio1() {
  const nombre = "Carlos";
  const ciudad = "Popayán";
  const anio = 2026;

  return (
    <div>
      <h2>Ejercicio 1</h2>
      <p>{`Hola, soy ${nombre} de ${ciudad} y estamos en ${anio}`}</p>
    </div>
  );
}

export default Ejercicio1;
