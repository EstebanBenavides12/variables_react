import React from 'react';

function Ejercicio10() {
  const estudiantes = [
    { nombre: "Ana", nota: 90 },
    { nombre: "Luis", nota: 75 },
    { nombre: "Pedro", nota: 60 },
  ];
  const promedio = estudiantes.reduce((sum, e) => sum + e.nota, 0) / estudiantes.length;

  return (
    <div>
      <h2>Ejercicio 10</h2>
      <ul>
        {estudiantes.map((est, index) => (
          <li key={index}>{est.nombre}: {est.nota}</li>
        ))}
      </ul>
      <p>Promedio del grupo: {promedio.toFixed(1)}</p>
    </div>
  );
}

export default Ejercicio10;
