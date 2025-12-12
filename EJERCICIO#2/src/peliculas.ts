/** 
 * Enum para el genero de la pelicula
 */
enum Genero {
  Accion,
  Comedia,
  Drama,
  Terror
}

/** 
 * Enum para el pais de la pelicula 
 */
enum Pais {
  Venezuela,
  España,
  EstadosUnidos,
  Japon
}

/**
 * Mostrar los géneros y paises disponibles
 */
function mostrarDatos() {
  console.log("=== Géneros de películas ===");
  console.log(Genero.Accion, "=", Genero[Genero.Accion]);
  console.log(Genero.Comedia, "=", Genero[Genero.Comedia]);
  console.log(Genero.Drama, "=", Genero[Genero.Drama]);
  console.log(Genero.Terror, "=", Genero[Genero.Terror]);

  console.log("\n=== Países de películas ===");
  console.log(Pais.Venezuela, "=", Pais[Pais.Venezuela]);
  console.log(Pais.España, "=", Pais[Pais.España]);
  console.log(Pais.EstadosUnidos, "=", Pais[Pais.EstadosUnidos]);
  console.log(Pais.Japon, "=", Pais[Pais.Japon]);
}

// Llamar la función
mostrarDatos();
