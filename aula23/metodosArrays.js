let original = [1, 2, 3, 4, 5];

// Método map: crea un nuevo array con los resultados de la función aplicada a cada elemento del array original
let mapResult = original.map(x => x * 2);
console.log("Resultado de map:", mapResult); // [2, 4, 6, 8, 10]    

// Método filter: crea un nuevo array con todos los elementos que cumplan la condición de la función
let filterResult = original.filter(x => x % 2 === 0);
console.log("Resultado de filter:", filterResult); // [2, 4]    