import React from 'react';

function Ejercicio8() {
  const fecha = new Date();
  const dia = fecha.getDate();
  const mes = fecha.getMonth() + 1;
  const anio = fecha.getFullYear();
  const hora = fecha.getHours();
  const minutos = fecha.getMinutes();

  return (
    <div>
      <h2>Ejercicio 8</h2>
      <p>Fecha actual: {dia}/{mes}/{anio}</p>
      <p>Hora: {hora}:{minutos < 10 ? `0${minutos}` : minutos}</p>
    </div>
  );
}

export default Ejercicio8;
