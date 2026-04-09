const mainCharacters = [
  "Luke",
  "Leia",
  "Han Solo",
  "Chewbacca",
  "Rey",
  "Anakin",
  "Obi-Wan",
];

function findArrayIndex(array, text) {
    // Recorremos el array posición por posición
    for (let i = 0; i < array.length; i++) {
        // Comparamos el elemento actual con el texto buscado
        if (array[i] === text) {
            // Si coinciden, devolvemos el índice (la posición i)
            return i;
        }
    }
    // Si termina el bucle y no encuentra nada, devolvemos -1 (estándar en JS)
    return "No encontrado";
}

// --- Comprobaciones y Ejemplos ---

const indexLuke = findArrayIndex(mainCharacters, "Luke");
console.log("Posición de Luke:", indexLuke); // Debería ser 0

const indexHan = findArrayIndex(mainCharacters, "Han Solo");
console.log("Posición de Han Solo:", indexHan); // Debería ser 2

const indexAnakin = findArrayIndex(mainCharacters, "Anakin");
console.log("Posición de Anakin:", indexAnakin); // Debería ser 5

const indexYoda = findArrayIndex(mainCharacters, "Yoda");
console.log("Posición de Yoda:", indexYoda); // Debería ser "No encontrado"