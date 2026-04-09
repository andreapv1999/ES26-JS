// --- EJERCICIO 5.1: Filtrar mayores de 18 ---
const ages51 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
const adults = ages51.filter(age => age > 18);

console.log("5.1 Mayores de 18:", adults);


// --- EJERCICIO 5.2: Filtrar números pares ---
const ages52 = [22, 14, 24, 55, 65, 21, 12, 13, 90];
// Usamos el operador módulo (%) para ver si el resto de dividir por 2 es 0
const evenAges = ages52.filter(age => age % 2 === 0);

console.log("5.2 Números pares:", evenAges);


// --- EJERCICIO 5.3: Filtrar por juego (League of Legends) ---
const streamers53 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'}, 
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const lolPlayers = streamers53.filter(streamer => streamer.gameMorePlayed === 'League of Legends');

console.log("5.3 Jugadores de LoL:", lolPlayers);


// --- EJERCICIO 5.4: Filtrar por nombre que contenga 'u' ---
const streamers54 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const streamersWithU = streamers54.filter(streamer => streamer.name.includes('u'));

console.log("5.4 Nombres con 'u':", streamersWithU);


// --- EJERCICIO 5.5: Filtrar por 'Legends' y modificar propiedad ---
// Nota: Aquí combinamos filter con una pequeña transformación de datos.
const streamers55 = [
	{name: 'Rubius', age: 32, gameMorePlayed: 'Minecraft'},
	{name: 'Ibai', age: 25, gameMorePlayed: 'League of Legends'},
	{name: 'Reven', age: 43, gameMorePlayed: 'League of Legends'},
	{name: 'AuronPlay', age: 33, gameMorePlayed: 'Among Us'}
];

const legendsStreamers = streamers55.filter(streamer => {
    const includesLegends = streamer.gameMorePlayed.includes('Legends');
    
    if (includesLegends) {
        if (streamer.age > 35) {
            streamer.gameMorePlayed = streamer.gameMorePlayed.toUpperCase();
        }
        return true;
    }
    return false;
});

console.log("5.5 Legends (Mayúsculas si > 35):", legendsStreamers);