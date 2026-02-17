import React from 'react';

function Ejercicio3() {
  const esMayorDeEdad = true;
  const edad = 22;

  return (
    <div>
      <h2>Ejercicio 3</h2>
      <p>Edad: {edad}</p>
      <p>{esMayorDeEdad ? "Es mayor de edad ✅" : "Es menor de edad ❌"}</p>
    </div>
  );
}

export default Ejercicio3;
