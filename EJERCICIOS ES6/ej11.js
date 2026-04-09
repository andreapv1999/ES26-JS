const users = [
  {
    name: "Alberto",
    favoritesSounds: {
      waves: { format: "mp3", volume: 50 },
      rain: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Antonio",
    favoritesSounds: {
      waves: { format: "mp3", volume: 30 },
      shower: { format: "ogg", volume: 55 },
      train: { format: "mp3", volume: 60 },
    },
  },
  {
    name: "Pedro",
    favoritesSounds: {
      shower: { format: "mp3", volume: 50 },
      train: { format: "ogg", volume: 60 },
      firecamp: { format: "mp3", volume: 80 },
    },
  },
  {
    name: "Cristina",
    favoritesSounds: {
      waves: { format: "mp3", volume: 67 },
      wind: { format: "ogg", volume: 35 },
      firecamp: { format: "mp3", volume: 60 },
    },
  },
];

// 1. Creamos un objeto vacío para almacenar el conteo
const soundCount = {};

// 2. Usamos for...of para recorrer la lista de usuarios
for (const user of users) {
    
    // 3. Usamos for...in para recoger el nombre de los sonidos (las llaves del objeto)
    for (const soundName in user.favoritesSounds) {
        
        // 4. Lógica de conteo:
        // Si el sonido ya existe en nuestro objeto contador, le sumamos 1
        if (soundCount[soundName]) {
            soundCount[soundName]++;
        } 
        // Si no existe (es la primera vez que lo vemos), lo inicializamos en 1
        else {
            soundCount[soundName] = 1;
        }
    }
}

// 5. Imprimimos el resultado final
console.log("Recuento de sonidos favoritos:");
console.log(soundCount);