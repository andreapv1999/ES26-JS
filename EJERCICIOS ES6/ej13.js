// --- Paso 1: Recuperamos la función del ejercicio anterior ---
function findArrayIndex(array, text) {
    for (let i = 0; i < array.length; i++) {
        if (array[i] === text) {
            return i;
        }
    }
    return -1; // Usamos -1 porque es el estándar para "no encontrado"
}

// --- Paso 2: Creamos la función removeItem ---
function removeItem(array, text) {
    // Buscamos el índice usando nuestra función anterior
    const index = findArrayIndex(array, text);

    // Si el índice es diferente de -1, significa que existe
    if (index !== -1) {
        // .splice(posicion, cuantos_elementos_borrar)
        array.splice(index, 1);
    }

    // Retornamos el array modificado
    return array;
}

// --- Paso 3: Ejemplos y comprobaciones ---

const mainCharacters = ["Luke", "Leia", "Han Solo", "Chewbacca", "Rey", "Anakin", "Obi-Wan"];

console.log("Original:", [...mainCharacters]); // Usamos spread para ver la foto original

// Ejemplo 1: Eliminamos a "Anakin"
removeItem(mainCharacters, "Anakin");
console.log("Tras eliminar a Anakin:", mainCharacters);

// Ejemplo 2: Eliminamos a "Luke"
removeItem(mainCharacters, "Luke");
console.log("Tras eliminar a Luke:", mainCharacters);

// Ejemplo 3: Intentamos eliminar a "Yoda" (no existe, no debería pasar nada)
removeItem(mainCharacters, "Yoda");
console.log("Tras intentar eliminar a Yoda:", mainCharacters);