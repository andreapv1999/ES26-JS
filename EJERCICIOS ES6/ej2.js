// --- EJERCICIO 2.1: Object Destructuring ---
const game = {title: 'The last us 2', gender: ['action', 'zombie', 'survival'], year: 2020};

const { title, gender, year } = game;

console.log("2.1:", title, gender, year);


// --- EJERCICIO 2.2: Array Destructuring ---
const fruits = ['Banana', 'Strawberry', 'Orange'];

const [fruit1, fruit2, fruit3] = fruits;

console.log("2.2:", fruit1, fruit2, fruit3);


// --- EJERCICIO 2.3: Destructuring en Funciones ---
const animalFunction = () => {
    return {name: 'Bengal Tiger', race: 'Tiger'}
};

const { name, race } = animalFunction();

console.log("2.3:", name, race);


// --- EJERCICIO 2.4: Destructuring Mixto (Objeto y Array) ---
const car = {name: 'Mazda 6', itv: [2015, 2011, 2020] };

// Extraemos las variables del objeto
const { name: carName, itv } = car;

// Extraemos los años del array itv
const [year1, year2, year3] = itv;

console.log("2.4 - Nombre y Array:", carName, itv);
console.log("2.4 - Años ITV:", year1, year2, year3);