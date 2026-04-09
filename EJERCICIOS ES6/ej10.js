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

// 1. Creamos variables para acumular el volumen total y el número de sonidos
let totalVolume = 0;
let totalSoundsCount = 0;

// 2. Usamos for...of para recorrer el array de usuarios
for (const user of users) {
    
    // 3. Usamos for...in para recorrer las claves del objeto favoritesSounds
    for (const soundKey in user.favoritesSounds) {
        
        // Accedemos al volumen de cada sonido usando la clave
        const sound = user.favoritesSounds[soundKey];
        
        totalVolume += sound.volume; // Sumamos el volumen
        totalSoundsCount++;          // Incrementamos el contador de sonidos
    }
}

// 4. Calculamos la media
const averageVolume = totalVolume / totalSoundsCount;

// 5. Imprimimos el resultado
console.log("Volumen total acumulado:", totalVolume);
console.log("Número total de sonidos:", totalSoundsCount);
console.log("La media de volumen es:", averageVolume);