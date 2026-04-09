const exams = [
    {name: 'Yuyu Cabeza Crack', score: 5}, 
    {name: 'Maria Aranda Jimenez', score: 1}, 
    {name: 'Cristóbal Martínez Lorenzo', score: 6}, 
    {name: 'Mercedez Regrera Brito', score: 7},
    {name: 'Pamela Anderson', score: 3},
    {name: 'Enrique Perez Lijó', score: 6},
    {name: 'Pedro Benitez Pacheco', score: 8},
    {name: 'Ayumi Hamasaki', score: 4},
    {name: 'Robert Kiyosaki', score: 2},
    {name: 'Keanu Reeves', score: 10}
];

// --- 7.1: Suma total de todas las notas ---
// El '0' al final es el valor inicial del acumulador (acc)
const totalScore = exams.reduce((acc, exam) => acc + exam.score, 0);

console.log("7.1 Suma total:", totalScore);


// --- 7.2: Suma de notas de los aprobados (>= 5) ---
const totalApprovedScore = exams.reduce((acc, exam) => {
    if (exam.score >= 5) {
        return acc + exam.score;
    }
    return acc;
}, 0);

console.log("7.2 Suma aprobados:", totalApprovedScore);


// --- 7.3: Media de todas las notas ---
const averageScore = exams.reduce((acc, exam, index, array) => {
    acc += exam.score;
    // Si estamos en el último elemento, dividimos por el total
    if (index === array.length - 1) {
        return acc / array.length;
    }
    return acc;
}, 0);

// Otra forma más simple de hacer la media:
// const averageSimple = totalScore / exams.length;

console.log("7.3 Media total:", averageScore);