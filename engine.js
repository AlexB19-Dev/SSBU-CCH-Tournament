console.log("SSBU CCH Tournament engine cargado");

const jugadoresPrueba = [
  { id: 1, tag: "Jugador_A", checkIn: true },
  { id: 2, tag: "Jugador_B", checkIn: false },
  { id: 3, tag: "Jugador_C", checkIn: true }
];

function obtenerJugadoresActivos(lista) {
  return lista.filter((jugador) => jugador.checkIn === true);
}

const activos = obtenerJugadoresActivos(jugadoresPrueba);
console.log("Jugadores listos para torneo:", activos);
