/**
 * Enum para el genero de la pelicula
 */
var Genero;
(function (Genero) {
    Genero[Genero["Accion"] = 0] = "Accion";
    Genero[Genero["Comedia"] = 1] = "Comedia";
    Genero[Genero["Drama"] = 2] = "Drama";
    Genero[Genero["Terror"] = 3] = "Terror";
})(Genero || (Genero = {}));
/**
 * Enum para el pais de la pelicula
 */
var Pais;
(function (Pais) {
    Pais[Pais["Venezuela"] = 0] = "Venezuela";
    Pais[Pais["Espa\u00F1a"] = 1] = "Espa\u00F1a";
    Pais[Pais["EstadosUnidos"] = 2] = "EstadosUnidos";
    Pais[Pais["Japon"] = 3] = "Japon";
})(Pais || (Pais = {}));
/**
 * Mostrar los generos y paises disponibles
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
// Llamar la funcion
mostrarDatos();
