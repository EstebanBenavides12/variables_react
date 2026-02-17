import React from 'react';

function Ejercicio6() {
  const nota = 85;
  let calificacion;

  if (nota >= 90) {
    calificacion = "Excelente";
  } else if (nota >= 80) {
    calificacion = "Bueno";
  } else if (nota >= 60) {
    calificacion = "Aprobado";
  } else {
    calificacion = "Reprobado";
  }

  return (
    <div>
      <h2>Ejercicio 6</h2>
      <p>Nota: {nota}</p>
      <p>Calificación: {calificacion}</p>
    </div>
  );
}

export default Ejercicio6;
