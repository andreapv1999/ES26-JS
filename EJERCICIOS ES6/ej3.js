// --- EJERCICIO 3.1: Copia de un array ---
const pointsList = [32, 54, 21, 64, 75, 43];
const pointsListCopy = [...pointsList];

console.log("3.1 Copia Array:", pointsListCopy);


// --- EJERCICIO 3.2: Copia de un objeto ---
const toy = {name: 'Bus Laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyCopy = {...toy};

console.log("3.2 Copia Objeto:", toyCopy);


// --- EJERCICIO 3.3: Unir dos arrays ---
const pointsList1 = [32, 54, 21, 64, 75, 43];
const pointsList2 = [54, 87, 99, 65, 32];
const joinedPoints = [...pointsList1, ...pointsList2];

console.log("3.3 Arrays unidos:", joinedPoints);


// --- EJERCICIO 3.4: Fusionar dos objetos ---
const toyToMerge = {name: 'Bus Laiyiar', date: '20-30-1995', color: 'multicolor'};
const toyUpdate = {lights: 'rgb', power: ['Volar like a dragon', 'Moonwalk']};
const mergedToy = {...toyToMerge, ...toyUpdate};

console.log("3.4 Objeto fusionado:", mergedToy);


// --- EJERCICIO 3.5: Copia eliminando una posición específica ---
// El ejercicio pide eliminar la posición 2 (índice 2, que es 'amarillo') sin usar métodos que muten el original.
const colors = ['rojo', 'azul', 'amarillo', 'verde', 'naranja'];

// Usamos spread para crear una copia que omita el índice 2
const colorsWithoutYellow = [...colors.slice(0, 2), ...colors.slice(3)];

console.log("3.5 Colores sin el 2º:", colorsWithoutYellow);