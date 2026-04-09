const fantasticFour = [
  "La antorcha humana",
  "Mr. Fantástico",
  "La mujer invisible",
  "La cosa",
];

function swap(array, index1, index2) {
    // 1. Guardamos el valor del primer índice en una variable temporal
    const temp = array[index1];

    // 2. Ponemos el valor del segundo índice en el lugar del primero
    array[index1] = array[index2];

    // 3. Ponemos el valor guardado en 'temp' en el lugar del segundo
    array[index2] = temp;

    // Retornamos el array con los cambios hechos
    return array;
}

// --- Comprobaciones ---

console.log("Original:", [...fantasticFour]);

// Intercambiamos "La antorcha humana" (0) con "La cosa" (3)
const result = swap(fantasticFour, 0, 3);

console.log("Después del swap:", result);