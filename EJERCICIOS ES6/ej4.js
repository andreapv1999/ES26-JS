// --- EJERCICIO 4.1: Extraer nombres con .map() ---
const users41 = [
    {id: 1, name: 'Abel'},
    {id: 2, name: 'Julia'},
    {id: 3, name: 'Pedro'},
    {id: 4, name: 'Amanda'}
];

const namesOnly = users41.map(user => user.name);

console.log("4.1 Nombres:", namesOnly);


// --- EJERCICIO 4.2: Cambiar nombres que empiezan por 'A' ---
const users42 = [
    {id: 1, name: 'Abel'},
    {id: 2, name: 'Julia'},
    {id: 3, name: 'Pedro'},
    {id: 4, name: 'Amanda'}
];

const modifiedNames = users42.map(user => {
    if (user.name.startsWith('A')) {
        return 'Anacleto';
    }
    return user.name;
});

console.log("4.2 Nombres modificados:", modifiedNames);


// --- EJERCICIO 4.3: Añadir '(Visitado)' según condición ---
const cities = [
    {isVisited: true, name: 'Tokyo'}, 
    {isVisited: false, name: 'Madagascar'},
    {isVisited: true, name: 'Amsterdam'}, 
    {isVisited: false, name: 'Seul'}
];

const cityStatus = cities.map(city => {
    if (city.isVisited) {
        return city.name + ' (Visitado)';
    }
    return city.name;
});

console.log("4.3 Ciudades:", cityStatus);