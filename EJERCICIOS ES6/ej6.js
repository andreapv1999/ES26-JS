// --- 6.1: Encontrar el número 100 ---
const numbers = [32, 21, 63, 95, 100, 67, 43];

const foundNumber = numbers.find(number => number === 100);

console.log("6.1 Número encontrado:", foundNumber);


// --- 6.2: Encontrar película del año 2010 ---
const movies = [
	{title: 'Madagascar', stars: 4.5, date: 2015},
	{title: 'Origen', stars: 5, date: 2010},
	{title: 'Your Name', stars: 5, date: 2016}
];

const movie2010 = movies.find(movie => movie.date === 2010);

console.log("6.2 Película de 2010:", movie2010);


// --- 6.3: Fusión de Alien y Mutación ---
const aliens = [
	{name: 'Zalamero', planet: 'Eden', age: 4029},
	{name: 'Paktu', planet: 'Andromeda', age: 32},
	{name: 'Cucushumushu', planet: 'Marte', age: 503021}
];

const mutations = [
	{name: 'Porompompero', description: 'Hace que el alien pueda adquirir la habilidad de tocar el tambor'},
	{name: 'Fly me to the moon', description: 'Permite volar, solo y exclusivamente a la luna'},
	{name: 'Andando que es gerundio', description: 'Invoca a un señor mayor como Personal Trainer'}
];

// 1. Buscamos el alien específico
const targetAlien = aliens.find(alien => alien.name === 'Cucushumushu');

// 2. Buscamos la mutación específica
const targetMutation = mutations.find(mutation => mutation.name === 'Porompompero');

// 3. Fusionamos usando spread operator (...)
// Metemos la mutación dentro de la propiedad .mutation
const fusedAlien = { ...targetAlien, mutation: { ...targetMutation } };

console.log("6.3 Alien fusionado:", fusedAlien);