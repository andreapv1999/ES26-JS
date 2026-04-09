// Arrow function con parámetros por defecto
const suma = (a = 10, b = 5) => {
  console.log(a + b);
};

// 1.1 Sin pasar ningún parámetro
suma();          // Resultado: 15

// 1.2 Pasando un solo parámetro
suma(20);        // Resultado: 25

// 1.3 Pasando dos parámetros
suma(3, 7);      // Resultado: 10
