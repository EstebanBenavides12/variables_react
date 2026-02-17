import React from 'react';

function Ejercicio4() {
  const frutas = ["Manzana", "Banana", "Naranja", "Fresa"];

  return (
    <div>
      <h2>Ejercicio 4</h2>
      <p>Lista de frutas:</p>
      <ul>
        {frutas.map((fruta, index) => (
          <li key={index}>{fruta}</li>
        ))}
      </ul>
    </div>
  );
}

export default Ejercicio4;
