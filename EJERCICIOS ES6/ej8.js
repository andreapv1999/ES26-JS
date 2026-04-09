const videogames = [
    {name: 'Final Fantasy VII', genders: ['RPG'], score: 9.5},
    {name: 'Assasins Creed Valhala', genders: ['Aventura', 'RPG'], score: 4.5},
    {name: 'The last of Us 2', genders: ['Acción', 'Aventura'], score: 9.8},
    {name: 'Super Mario Bros', genders: ['Plataforma'], score: 8.5},
    {name: 'Genshin Impact', genders: ['RPG', 'Aventura'], score: 7.5},
    {name: 'Legend of Zelda: Breath of the wild', genders: ['RPG'], score: 10},
];

// 1. Filtramos los videojuegos que contengan el género 'RPG'
// Usamos .find() dentro del filter para comprobar si el género existe en el array 'genders'
const rpgGames = videogames.filter(game => 
    game.genders.find(gender => gender === 'RPG')
);

// 2. Usamos .reduce() para calcular la media de los scores de esos juegos filtrados
const averageRpgScore = rpgGames.reduce((acc, game, index, array) => {
    acc += game.score;
    
    // Si es el último elemento del array filtrado, dividimos por el total para la media
    if (index === array.length - 1) {
        return acc / array.length;
    }
    return acc;
}, 0);

console.log("Juegos RPG filtrados:", rpgGames);
console.log("Media de puntuación de los RPG:", averageRpgScore);