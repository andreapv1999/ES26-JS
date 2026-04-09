// Definimos la función rollDice que acepta el parámetro 'faces' (caras)
function rollDice(faces) {
  
  // Paso 1: Math.random() genera un decimal entre 0 y 0.99
  // Paso 2: Lo multiplicamos por el número de caras (ej: 6) -> 0 a 5.94
  // Paso 3: Math.floor() redondea hacia abajo y quita los decimales -> 0 a 5
  // Paso 4: Sumamos 1 para que el rango sea de 1 a 6
  
  const result = Math.floor(Math.random() * faces) + 1;
  
  return result;
}

// --- Ejemplos para probar ---

// Tirada de un dado normal (6 caras)
const dado6 = rollDice(6);
console.log("Resultado dado de 6 caras:", dado6);

// Tirada de un dado de rol (20 caras)
const dado20 = rollDice(20);
console.log("Resultado dado de 20 caras:", dado20);

// Tirada de un dado de 10 caras
const dado10 = rollDice(10);
console.log("Resultado dado de 10 caras:", dado10);