import { leerSuperheroes, agregarSuperheroes } from "./utils.mjs";


const archivoOriginal = './superheroes.txt';
const archivoNuevos = './agregarSuperheroes.txt'


//Agregar nuevos superhéroes
agregarSuperheroes(archivoOriginal, archivoNuevos);

//Leer y mostrar la lista de superhérores ordenada
const superheroes = leerSuperheroes(archivoOriginal);
console.log('Superhérores ordenados');
console.log(superheroes);