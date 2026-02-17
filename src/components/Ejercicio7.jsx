import React from 'react';

function Ejercicio7() {
  const radio = 5;
  const pi = Math.PI;
  const area = pi * radio * radio;
  const perimetro = 2 * pi * radio;

  return (
    <div>
      <h2>Ejercicio 7</h2>
      <p>Radio: {radio}</p>
      <p>Área del círculo: {area.toFixed(2)}</p>
      <p>Perímetro del círculo: {perimetro.toFixed(2)}</p>
    </div>
  );
}

export default Ejercicio7;
