import React from 'react';

function Ejercicio5() {
  const persona = {
    nombre: "María",
    profesion: "Ingeniera",
    pais: "Colombia",
  };

  return (
    <div>
      <h2>Ejercicio 5</h2>
      <p>Nombre: {persona.nombre}</p>
      <p>Profesión: {persona.profesion}</p>
      <p>País: {persona.pais}</p>
    </div>
  );
}

export default Ejercicio5;
