import fs from 'fs';

//CLASE PARA REPRESENTAR UN SUPERHÉROE: Defino un modelo para los superheroes 
//con todas las propiedades necesarias.

class Superheroe { 
    constructor(id, nombreSuperheroe, nombreReal, nombreSociedad, 
    edad, planetaOrigen, debilidad, poder, 
    habilidadEspecial, aliado, enemigo)
    {
        this.id = id;
        this.nombreSuperheroe = nombreSuperheroe;
        this.nombreReal = nombreReal;
        this.nombreSociedad = nombreSociedad;
        this.edad = edad;
        this.planetaOrigen = planetaOrigen;
        this.debilidad = debilidad;
        this.poder = poder;
        this.habilidadEspecial = habilidadEspecial;
        this.aliado = aliado;
        this.enemigo = enemigo;
    }
}

//FUNCION PARA LEER Y ORDENAR LOS SUPERHÉROES: Lee el archivo JSON,
// lo convierte en objetos Superheroe, los ordena por el nombre del 
// superhéroe y devuelvv la lista ordenada.

export function leerSuperheroes(ruta) {
    const datos = fs.readFileSync(ruta, 'utf8');
    const superheroresArray = JSON.parse(datos);

    //Convertir a instancias de Superheroe
    const superheroes = superheroresArray.map(
    hero => new Superheroe(hero.id, hero.nombreSuperheroe, hero.nombreReal,
            hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad,
            hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo)
    );

    //Ordenar por nombre de Superhéroes
    superheroes.sort((a, b) => a.nombreSuperheroe.localeCompare (b.nombreSuperheroe));
    return superheroes;
};


//NUEVA FUNCION PARA AGREGAR SUPERHÉROES: convierte los datos de los nuevos superhéroes
//en instancias de Superheroe.

export function agregarSuperheroes(rutaOriginal, rutaNuevos) {
    const datosOriginales = fs.readFileSync(rutaOriginal, 'utf8'); //lee el archivo de los superhérores existentes
    const datosNuevos = fs.readFileSync(rutaNuevos, 'utf8'); //lee el archivo con los nuevos superhéroes.

    const superheroesOriginales = JSON.parse(datosOriginales);
    const nuevosSuperheroes = JSON.parse(datosNuevos);

    //Convertir los nuevos superhéroes a instancias de Superheroe
    const instanciasNuevos = nuevosSuperheroes.map(
        hero => new Superheroe(hero.id, hero.nombreSuperheroe, hero.nombreReal,
            hero.nombreSociedad, hero.edad, hero.planetaOrigen, hero.debilidad,
            hero.poder, hero.habilidadEspecial, hero.aliado, hero.enemigo)
        );

        //Combinar listas
        const listaActualizada = [...superheroesOriginales, ...instanciasNuevos];

        //Guardar la lista actualizada
        fs.writeFileSync(rutaOriginal, JSON.stringify(listaActualizada, null, 2),
        'utf8');
        console.log('Lista de superhérores actualizada con éxito.');
}