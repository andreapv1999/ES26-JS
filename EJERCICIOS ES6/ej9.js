const movies = [
  {
    title: "Bracula: Condemor II",
    duration: 192,
    categories: ["comedia", "aventura"],
  },
  {
    title: "Spider-Man: No Way Home",
    duration: 122,
    categories: ["aventura", "acción"],
  },
  {
    title: "The Voices",
    duration: 223,
    categories: ["comedia", "thriller"],
  },
  {
    title: "Shrek",
    duration: 111,
    categories: ["comedia", "aventura", "animación"],
  },
];

// 1. Creamos el array vacío donde guardaremos las categorías únicas
const uniqueCategories = [];

// 2. Recorremos el array de películas con for...of
for (const movie of movies) {
    
    // 3. Como 'categories' es otro array, recorremos cada categoría de la película
    for (const category of movie.categories) {
        
        // 4. Comprobamos si la categoría ya existe en nuestro array 'uniqueCategories'
        // Si NO existe (!), la añadimos
        if (!uniqueCategories.includes(category)) {
            uniqueCategories.push(category);
        }
    }
}

// 5. Imprimimos el resultado final
console.log("Categorías únicas:", uniqueCategories);