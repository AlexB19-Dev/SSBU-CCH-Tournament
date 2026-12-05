console.log("SSBU CCH Tournament engine cargado");

// PSS = PontSSmash (sistema de puntuación basado en Elo)
const jugadoresPrueba = [
  { id: 1, tag: "Jugador_A", checkIn: true, PSS: 1080 },
  { id: 2, tag: "Jugador_B", checkIn: false, PSS: 1020 },
  { id: 3, tag: "Jugador_C", checkIn: true, PSS: 960 }
];

function obtenerJugadoresActivos(lista) {
  return lista.filter((jugador) => jugador.checkIn === true);
}

function calcularBracketInfo(cantidadJugadores) {
  if (cantidadJugadores <= 1) {
    return { tamanoBracket: cantidadJugadores, byes: 0 };
  }

  let tamano = 1;
  while (tamano < cantidadJugadores) {
    tamano *= 2;
  }

  const byes = tamano - cantidadJugadores;
  return { tamanoBracket: tamano, byes };
}

const activos = obtenerJugadoresActivos(jugadoresPrueba);
const infoBracket = calcularBracketInfo(activos.length);

console.log("Jugadores listos para torneo:", activos);
console.log("Info del bracket:", infoBracket);
